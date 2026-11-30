import { useState } from "react";
import "./CircleDialGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const SYMBOLS = ["♥", "♠", "♣", "◆"];
const SYMBOL_SIZE = {
    "♥": 30,
    "♠": 30,
    "♣": 30,
    "◆": 18,
};
const ANSWER_OUTER = 1;
const ANSWER_INNER = 3;

const CircleDialGame = ({ sceneId, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const [outerStep, setOuterStep] = useState(0);
    const [innerStep, setInnerStep] = useState(0);
    const [result, setResult] = useState(null);

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    const outerTopIndex = (4 - (outerStep % 4)) % 4;
    const innerTopIndex = (4 - (innerStep % 4)) % 4;

    function rotateOuter() {
        if (result) return;
        setOuterStep(prev => prev + 1);
    }

    function rotateInner() {
        if (result) return;
        setInnerStep(prev => prev + 1);
    }

    function handleConfirm() {
        if (outerTopIndex === ANSWER_OUTER && innerTopIndex === ANSWER_INNER) {
            setResult("clear");
            resetFailCount(sceneId);
            setTimeout(() => playEffectSfx(), 300);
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

    function getSymbolAngle(symbolIndex, step) {
        return (symbolIndex * 90 + step * 90) % 360;
    }

    function polarToXY(angle, radius, cx, cy) {
        const rad = ((angle - 90) * Math.PI) / 180;
        return {
            x: cx + radius * Math.cos(rad),
            y: cy + radius * Math.sin(rad),
        };
    }

    const cx = 150, cy = 150;
    const outerR = 100, innerR = 55;
    const outerSymR = outerR + 18;
    const innerSymR = innerR + 18; 

    return (
        <div className="modal modal_minigame CircleDialGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        일기장의 잠금장치
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body circle_dial_body">
                    <svg className="circle_dial_svg" width="300" height="300" viewBox="0 0 300 300">

                        {/* 바깥 다이얼 링 */}
                        <circle cx={cx} cy={cy} r={outerR + 18}
                            fill="none" stroke="#3a2020" strokeWidth="36" />
                        <circle cx={cx} cy={cy} r={outerR + 18}
                            fill="none" stroke="#851d1d" strokeWidth="1" opacity="0.5" />

                        {/* 바깥 다이얼 문양 */}
                        <g style={{
                            transform: `rotate(${outerStep * 90}deg)`,
                            transformOrigin: `${cx}px ${cy}px`,
                            transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                        }}>
                            {SYMBOLS.map((sym, i) => {
                                const angle = getSymbolAngle(i, 0); 
                                const pos = polarToXY(angle, outerSymR, cx, cy);
                                const isTop = i === outerTopIndex;
                                return (
                                    <g key={i} onClick={isTop ? rotateOuter : undefined} 
                                        style={{ cursor: isTop ? "pointer" : "default" }}>
                                        <circle cx={pos.x} cy={pos.y} r="20" fill="transparent" />
                                        <text x={pos.x} y={pos.y}
                                            textAnchor="middle" dominantBaseline="central"
                                            fontSize={isTop ? SYMBOL_SIZE[sym] + 2 : SYMBOL_SIZE[sym]}
                                            fill={isTop ? "#c8a060" : "#664444"}
                                            fontFamily="Arial, sans-serif"
                                            transform={`rotate(${-outerStep * 90}, ${pos.x}, ${pos.y})`}
                                            style={{ userSelect: "none", fontVariantEmoji: "text" }}>
                                            {sym}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>
                        

                        {/* 안쪽 다이얼 링 */}
                        <circle cx={cx} cy={cy} r={innerR + 18}
                            fill="none" stroke="#2a1010" strokeWidth="36" />
                        <circle cx={cx} cy={cy} r={innerR + 18}
                            fill="none" stroke="#851d1d" strokeWidth="1" opacity="0.3" />

                        {/* 안쪽 다이얼 문양 */}
                        <g style={{
                            transform: `rotate(${innerStep * 90}deg)`,
                            transformOrigin: `${cx}px ${cy}px`,
                            transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
                        }}>
                            {SYMBOLS.map((sym, i) => {
                                const angle = getSymbolAngle(i, 0);
                                const pos = polarToXY(angle, innerSymR, cx, cy);
                                const isTop = i === innerTopIndex;
                                return (
                                    <g key={i} onClick={isTop ? rotateInner : undefined} 
                                        style={{ cursor: isTop ? "pointer" : "default" }}>
                                        <circle cx={pos.x} cy={pos.y} r="20" fill="transparent" />
                                        <text x={pos.x} y={pos.y}
                                            textAnchor="middle" dominantBaseline="central"
                                            fontSize={isTop ? SYMBOL_SIZE[sym] + 2 : SYMBOL_SIZE[sym]}
                                            fill={isTop ? "#c8a060" : "#664444"}
                                            fontFamily="Arial, sans-serif"
                                            transform={`rotate(${-innerStep * 90}, ${pos.x}, ${pos.y})`}
                                            style={{ userSelect: "none" }}>
                                            {sym}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>

                        {/* 중앙 */}
                        <circle cx={cx} cy={cy} r="20"
                            fill="#1a0e0e" stroke="#3a2020" strokeWidth="1" />

                        {/* 12시 방향 표시 */}
                        <polygon
                            points={`${cx},${cy - outerR - 35} ${cx - 6},${cy - outerR - 47} ${cx + 6},${cy - outerR - 47}`}
                            fill="#c8a060" opacity="0.8" />

                        {/* 결과 오버레이 */}
                        {result && (
                            <>
                                <circle cx={cx} cy={cy} r="130"
                                    fill={result === "clear" ? "rgba(100,200,100,0.15)" : "rgba(200,50,50,0.15)"} />
                                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central"
                                    fontSize="18" fill={result === "clear" ? "#88cc88" : "#cc5555"}>
                                    {result === "clear" ? "해제" : "틀렸습니다."}
                                </text>
                            </>
                        )}
                    </svg>

                    {/* 현재 상태 표시 */}
                    <div className="circle_dial_status" style={{ display: "none" }}>
                        바깥: <span style={{ fontSize: SYMBOL_SIZE[SYMBOLS[outerTopIndex]] }}>{SYMBOLS[outerTopIndex]}</span>
                        &nbsp;&nbsp;
                        안쪽: <span style={{ fontSize: SYMBOL_SIZE[SYMBOLS[innerTopIndex]] }}>{SYMBOLS[innerTopIndex]}</span>
                    </div>

                    {/* 회전 버튼 */}
                    {/* <div className="circle_dial_btns">
                        <button className="Button Btn_6" onClick={rotateOuter}>바깥 회전</button>
                        <button className="Button Btn_6" onClick={rotateInner}>안쪽 회전</button>
                    </div> */}

                    {/* 확인 버튼 */}
                    <div className="circle_dial_confirm">
                        <button className="Button Btn_6"
                            onClick={handleConfirm}
                            disabled={!!result}>
                            <span>입력</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default CircleDialGame;