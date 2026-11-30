import { useState, useRef } from "react";
import "./InputGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const InputGame = ({ sceneId, answer, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const [input, setInput] = useState(["", ""]);
    const [result, setResult] = useState(null);
    const finalInput = useRef(["", ""]); // 조합 완료된 값 별도 저장

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    function handleChange(index, e) {
        const next = [...input];
        next[index] = e.target.value.slice(0, 1);
        setInput(next);
    }

    function handleCompositionEnd(index, e) {
        const value = e.target.value.slice(0, 1);
        finalInput.current[index] = value; // 조합 완료된 값 저장
        const next = [...input];
        next[index] = value;
        setInput(next);
        if (index === 0) {
            setTimeout(() => {
                document.getElementById("input_1").focus();
            }, 10);
        }
    }

    function handleConfirm() {
        // input state 값을 직접 비교
        const typed = input[0] + input[1];
        // console.log("입력값:", typed, "정답:", answer); // 확인용
        if (typed === answer) {
            setResult("clear");
            resetFailCount(sceneId); 
            setTimeout(() => playEffectSfx(), 300);
            setTimeout(() => onClear(), 1000);
        } else {
            setResult("fail");
            registerFail(sceneId); 
            setTimeout(() => {
                setResult(null);
                setInput(["", ""]);
                finalInput.current = ["", ""];
                onFail();
            }, 1000);
        }
    }

    return (
        <div className="modal modal_minigame InputGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        714호의 잠긴 상자                        
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body input_game_body">
                    <p className="input_game_desc">두 글자를 입력하세요.</p>

                    <div className="input_game_boxes">
                        <input
                            id="input_0"
                            className={`input_game_box ${result === "fail" ? "fail" : ""} ${result === "clear" ? "clear" : ""}`}
                            type="text"
                            value={input[0]}
                            onChange={e => handleChange(0, e)}
                            onCompositionEnd={e => handleCompositionEnd(0, e)}
                            maxLength={2}
                        />
                        <input
                            id="input_1"
                            className={`input_game_box ${result === "fail" ? "fail" : ""} ${result === "clear" ? "clear" : ""}`}
                            type="text"
                            value={input[1]}
                            onChange={e => handleChange(1, e)}
                            onCompositionEnd={e => handleCompositionEnd(1, e)}
                            maxLength={2}
                        />
                    </div>

                    {result && (
                        <p className={`input_game_result ${result}`}>
                            {result === "clear" ? "해제" : "틀렸습니다."}
                        </p>
                    )}

                    <div className="input_game_confirm">
                        <button className="Button Btn_6"
                            onClick={handleConfirm}
                            disabled={!!result || input.some(c => !c)}>
                            <span>확정</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default InputGame;