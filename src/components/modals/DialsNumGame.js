import { useState } from "react";
import "./DialsNumGame.css";
import { useGame } from "../../context/GameContext";  
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const DialsNumGame = ({ sceneId, answer, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const digits = String(answer).split("").map(Number);
    const length = digits.length;

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    const [values, setValues] = useState(Array(length).fill(0));
    const [result, setResult] = useState(null);

    function change(index, direction) {
        if (result) return;
        setValues(prev => {
            const next = [...prev];
            next[index] = (next[index] + direction + 10) % 10;
            return next;
        });
    }

    function handleConfirm() {
        if (result) return;
        const inputAnswer = values.join("");
        if (inputAnswer === String(answer)) {
            setResult("clear");
            resetFailCount(sceneId);
            setTimeout(() => playEffectSfx(), 300);
            setTimeout(() => onClear(), 1000);
        } else {
            setResult("fail");
            registerFail(sceneId); 
            setTimeout(() => {
                setResult(null);
                setValues(Array(length).fill(0));
                onFail();
            }, 1000);
        }
    }

    const colorClass = result === "clear" ? "color_clear"
        : result === "fail" ? "color_fail"
        : "color_default";

    return (
        <div className="modal modal_minigame DialsNumGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        512호 벽장 잠금장치
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body dials_body">
                    
                    <p className="input_game_desc">T - (W+O) = ?</p>

                    <div className="dials_wrap">
                        {values.map((val, i) => (
                            <div key={i} className="dial_item">
                                <button className="Button dial_arrow"
                                    onClick={() => change(i, 1)}
                                    disabled={!!result}>
                                    <span>▲</span>
                                </button>

                                <div className={`dial_display ${colorClass}`}>
                                    {val}
                                </div>

                                <button className="Button dial_arrow"
                                    onClick={() => change(i, -1)}
                                    disabled={!!result}>
                                    <span>▼</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {result && (
                        <div className={`dial_result ${colorClass}`}>
                            {result === "clear" ? "해제" : "틀렸습니다."}
                        </div>
                    )}

                    <button className="Button Btn_6 dial_confirm"
                        onClick={handleConfirm}
                        disabled={!!result}>
                        <span>입력</span>
                    </button>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default DialsNumGame;