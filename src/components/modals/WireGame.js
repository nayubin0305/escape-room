import { useState, useRef } from "react";
import "./WireGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

// 왼쪽: L I V E (고정)
// 오른쪽: 1 2 3 4 (고정)
// 정답: EVIL 순서 = E→1, V→2, I→3, L→4
// 즉 L→4, I→3, V→2, E→1
const LEFT_LABELS  = ["L", "I", "V", "E"];
const RIGHT_LABELS = ["1", "2", "3", "4"];
const ANSWER = { 0: 3, 1: 2, 2: 1, 3: 0 }; // L→4(idx3), I→3(idx2), V→2(idx1), E→1(idx0)

const COLORS = ["#D85A30", "#378ADD", "#639922", "#9B59B6"];
const GRAY = "#554444";

const LY = [60, 110, 160, 210];
const RY = [60, 110, 160, 210];
const SVG_W = 320;
const SVG_H = 270;
const LX = 60;
const RX = 260;

const WireGame = ({ sceneId, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const [connections, setConnections] = useState(new Map());
    const [selected, setSelected] = useState(null); // { side: "L"|"R", idx }
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [result, setResult] = useState(null);
    const svgRef = useRef(null);

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    function removeConnection(lIdx, conn) {
        const next = new Map(conn);
        next.delete(lIdx);
        return next;
    }

    function rightConnectedTo(rIdx, conn) {
        for (const [l, r] of conn) if (r === rIdx) return l;
        return -1;
    }

    function handleClickLeft(idx) {
        if (result) return;

        if (selected?.side === "L" && selected?.idx === idx) {
            // 같은 노드 재클릭 → 선택 해제
            setSelected(null);
            return;
        }
        if (selected?.side === "L") {
            // 다른 왼쪽 노드 클릭 → 선택 변경
            setSelected({ side: "L", idx });
            return;
        }
        // 새로 선택
        let conn = new Map(connections);
        if (conn.has(idx)) conn = removeConnection(idx, conn);
        setConnections(conn);
        setSelected({ side: "L", idx });
        setMousePos({ x: LX + 18, y: LY[idx] });
    }

    function handleClickRight(idx) {
        if (result) return;
        if (!selected || selected.side !== "L") {
            // 오른쪽만 클릭 → 연결 해제
            const occ = rightConnectedTo(idx, connections);
            if (occ !== -1) {
                setConnections(removeConnection(occ, connections));
            }
            return;
        }

        const lIdx = selected.idx;
        setSelected(null);

        let conn = new Map(connections);
        // 기존 연결 해제
        conn = removeConnection(lIdx, conn);
        const occ = rightConnectedTo(idx, conn);
        if (occ !== -1) conn = removeConnection(occ, conn);

        conn.set(lIdx, idx);
        setConnections(conn);

        // 4개 다 연결되면 자동 확인
        if (conn.size === LEFT_LABELS.length) {
            const allOk = [...conn.entries()].every(([l, r]) => ANSWER[l] === r);
            
            if (allOk) {
                setResult("clear");
                resetFailCount(sceneId);
                setTimeout(() => playEffectSfx(), 300);
                setTimeout(() => onClear(), 1000);
            } else {
                setResult("fail");
                registerFail(sceneId); 
                setTimeout(() => {
                    setResult(null);
                    setConnections(new Map());
                    onFail();
                }, 1000);
            }
        }
    }

    function handleReset() {
        setConnections(new Map());
        setSelected(null);
        setResult(null);
    }

    function handleMouseMove(e) {
        if (!selected || selected.side !== "L") return;
        const rect = svgRef.current.getBoundingClientRect();
        setMousePos({
            x: (e.clientX - rect.left) * (SVG_W / rect.width),
            y: (e.clientY - rect.top)  * (SVG_H / rect.height),
        });
    }

    function isLeftSelected(idx) {
        return selected?.side === "L" && selected?.idx === idx;
    }

    function getLineColor(lIdx) {
        const rIdx = connections.get(lIdx);
        if (rIdx === undefined) return GRAY;
        return ANSWER[lIdx] === rIdx ? COLORS[lIdx] : GRAY;
    }

    return (
        <div className="modal modal_minigame WireGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        512호 전선
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body wire_body">

                    <p className="wire_desc">
                        {result === "clear" ? "연결 완료!"
                         : result === "fail"  ? "잘못된 연결입니다."
                         : selected?.side === "L" ? "오른쪽 번호에 연결하세요."
                         : "왼쪽을 클릭하여 단어가 되는 순서로 연결하세요."}
                    </p>

                    <svg
                        ref={svgRef}
                        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                        className="wire_svg"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setSelected(s => s?.side === "L" ? s : null)}
                    >
                        {/* 연결된 전선 */}
                        {[...connections.entries()].map(([lIdx, rIdx]) => (
                            <line key={lIdx}
                                x1={LX + 18} y1={LY[lIdx]}
                                x2={RX - 18} y2={RY[rIdx]}
                                stroke={getLineColor(lIdx)}
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                        ))}

                        {/* 미리보기 전선 */}
                        {selected?.side === "L" && (
                            <line
                                x1={LX + 18} y1={LY[selected.idx]}
                                x2={mousePos.x} y2={mousePos.y}
                                stroke={COLORS[selected.idx]}
                                strokeWidth="2.5"
                                strokeDasharray="6 4"
                                opacity="0.5"
                            />
                        )}

                        {/* 왼쪽 노드 */}
                        {LEFT_LABELS.map((label, i) => (
                            <g key={i} className="wire_node" onClick={() => handleClickLeft(i)}>
                                <circle
                                    cx={LX} cy={LY[i]} r="18"
                                    fill={`${COLORS[i]}22`}
                                    stroke={COLORS[i]}
                                    strokeWidth={isLeftSelected(i) ? "3.5" : "1.5"}
                                />
                                <text x={LX} y={LY[i]}
                                    textAnchor="middle" dominantBaseline="central"
                                    fontSize="13" fontWeight="600"
                                    fill={COLORS[i]}
                                    style={{ pointerEvents: "none" }}>
                                    {label}
                                </text>
                            </g>
                        ))}

                        {/* 오른쪽 노드 */}
                        {RIGHT_LABELS.map((label, i) => {
                            const connectedL = rightConnectedTo(i, connections);
                            const isConnected = connectedL !== -1;
                            return (
                                <g key={i} className="wire_node" onClick={() => handleClickRight(i)}>
                                    <circle
                                        cx={RX} cy={RY[i]} r="18"
                                        fill={isConnected ? `${COLORS[connectedL]}22` : "#1a0e0e"}
                                        stroke={isConnected ? COLORS[connectedL] : "#3a2020"}
                                        strokeWidth="1.5"
                                    />
                                    <text x={RX} y={RY[i]}
                                        textAnchor="middle" dominantBaseline="central"
                                        fontSize="13" fontWeight="600"
                                        fill={isConnected ? COLORS[connectedL] : "#888"}
                                        style={{ pointerEvents: "none" }}>
                                        {label}
                                    </text>
                                </g>
                            );
                        })}
                    </svg>

                    {!result && (
                        <button className="Button Btn_6 wire_reset" onClick={handleReset}>
                            <span className="material-symbols-outlined">refresh</span>
                        </button>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default WireGame;