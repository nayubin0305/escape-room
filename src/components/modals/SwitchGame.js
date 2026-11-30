import { useState } from "react";
import "./SwitchGame.css";
import { useGame } from "../../context/GameContext";
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

// 6×6 정답 패턴
// 1 = ON(■), 0 = OFF(□)
const ANSWER = [
    [1, 0, 0, 0, 0, 1],
    [1, 1, 0, 0, 1, 1],
    [0, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 0, 0],
    [0, 0, 1, 1, 0, 0],
    [1, 1, 1, 1, 1, 1],
];

const CELL_CHARS = [
    ["A", "B", "C", "D", "E", "F"],
    ["G", "H", "I", "J", "K", "L"],
    ["M", "N", "O", "P", "Q", "R"],
    ["S", "T", "U", "V", "W", "X"],
    ["Y", "Z", "A", "B", "C", "D"],
    ["E", "F", "G", "H", "I", "J"],
];

// 쪽지별 담당 영역 (row 시작, col 시작, row 끝, col 끝)
const ART_REGIONS = {
    "Item_artA": { rStart: 0, rEnd: 3, cStart: 0, cEnd: 3 }, // 왼쪽 위
    "Item_artB": { rStart: 0, rEnd: 3, cStart: 3, cEnd: 6 }, // 오른쪽 위
    "Item_artC": { rStart: 3, rEnd: 6, cStart: 0, cEnd: 3 }, // 왼쪽 아래
    "Item_artD": { rStart: 3, rEnd: 6, cStart: 3, cEnd: 6 }, // 오른쪽 아래
};

const ART_LABELS = {
    "Item_artA": "A",
    "Item_artB": "B",
    "Item_artC": "C",
    "Item_artD": "D",
};

const SwitchGame = ({ sceneId, onClear, onFail, onClose, hint }) => {
    const { hasItem, playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame();

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    // 초기값: 전부 OFF
    const [grid, setGrid] = useState(
        Array.from({ length: 6 }, () => Array(6).fill(0))
    );
    const [result, setResult] = useState(null);
    const [viewingArt, setViewingArt] = useState(null);

    // 어느 쪽지가 있는지
    const hasArtA = hasItem("Item_artA");
    const hasArtB = hasItem("Item_artB");
    const hasArtC = hasItem("Item_artC");
    const hasArtD = hasItem("Item_artD");

    // 셀 클릭 → 토글
    function handleCellClick(r, c) {
        if (result) return;
        setGrid(prev => {
            const next = prev.map(row => [...row]);
            next[r][c] = next[r][c] === 1 ? 0 : 1;
            return next;
        });
    }

    // 확인
    function handleConfirm() {
        if (result) return;
        const allOk = ANSWER.every((row, r) =>
            row.every((val, c) => val === grid[r][c])
        );

        if (allOk) {
            setResult("clear");
            resetFailCount(sceneId);
            setTimeout(() => playEffectSfx("iron_door2_O"), 300);
            setTimeout(() => onClear(), 1000);
        } else {
            setResult("fail");
            registerFail(sceneId); 
            setTimeout(() => {
                setResult(null);
                onFail();
            }, 1000);
        }
    }

    // 초기화
    function handleReset() {
        setGrid(Array.from({ length: 6 }, () => Array(6).fill(0)));
        setResult(null);
    }

    // 해당 셀이 어느 쪽지 영역인지
    function getRegionItem(r, c) {
        for (const [itemId, region] of Object.entries(ART_REGIONS)) {
            if (r >= region.rStart && r < region.rEnd && c >= region.cStart && c < region.cEnd) {
                return itemId;
            }
        }
        return null;
    }

    // 쪽지 보유 여부
    function hasArtItem(itemId) {
        switch (itemId) {
            case "Item_artA": return hasArtA;
            case "Item_artB": return hasArtB;
            case "Item_artC": return hasArtC;
            case "Item_artD": return hasArtD;
            default: return false;
        }
    }
    
    function handleArtBadgeClick(itemId) {
        if (!hasArtItem(itemId)) return;
        setViewingArt(prev => prev === itemId ? null : itemId);
    }

    return (
        <div className="modal modal_minigame SwitchGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        계단의 잠금장치
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body switch_body">

                    {/* 쪽지 보유 현황 */}
                    <div className="switch_arts">
                        {Object.entries(ART_LABELS).map(([itemId, label]) => (
                            <div key={itemId} 
                                className={`switch_art_badge ${hasArtItem(itemId) ? "has" : "missing"}`}
                                onClick={() => handleArtBadgeClick(itemId)}
                                style={{ cursor: hasArtItem(itemId) ? "pointer" : "default" }}
                            >
                                쪽지 {label}
                            </div>
                        ))}
                    </div>

                    {/* 쪽지 이미지 팝업 */}
                    {viewingArt && (
                        <div className="switch_art_popup" onClick={() => setViewingArt(null)}>
                            <img src={`/img/items/${viewingArt}.png`} alt={ART_LABELS[viewingArt]}
                                onError={e => { e.target.style.display = "none"; }} />
                        </div>
                    )}

                    {/* 격자 */}
                    <div className="switch_grid">
                        {grid.map((row, r) =>
                            row.map((val, c) => {
                                const regionItem = getRegionItem(r, c);
                                const hasHint = hasArtItem(regionItem);
                                const isOn = val === 1;
                                const isAnswer = ANSWER[r][c] === 1;

                                return (
                                    <div
                                        key={`${r}-${c}`}
                                        className={`switch_cell
                                            ${isOn ? "on" : "off"}
                                            ${hasHint ? "on_hint" : "off_hint"}
                                            ${result === "clear" && isAnswer ? "correct" : ""}
                                            ${result === "fail" && isOn && !isAnswer ? "wrong" : ""}
                                        `}
                                        onClick={() => handleCellClick(r, c)}
                                    >
                                        <span className="switch_char">{CELL_CHARS[r][c]}</span>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* 결과 */}
                    {result && (
                        <p className={`switch_result ${result}`}>
                            {result === "clear" ? "잠금이 해제됩니다." : "패턴이 맞지 않습니다."}
                        </p>
                    )}

                    {/* 버튼 */}
                    {!result && (
                        <div className="switch_btns">
                            <button className="Button Btn_6" onClick={handleReset}>
                                <span>초기화</span>
                            </button>
                            <button className="Button Btn_6" onClick={handleConfirm}>
                                <span>확인</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default SwitchGame;