import { useState } from "react";
import "./SymAnagramGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const SymAnagramGame = ({ sceneId, answer, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const letters = ["M","E","R","C","I"];
    const [selected, setSelected] = useState([]); // 누른 순서대로 저장
    const [result, setResult] = useState(null);

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    function handleClick(letter, index) {
        if (result) return;
        // 이미 선택된 버튼이면 무시
        if (selected.find(s => s.index === index)) return;

        const next = [...selected, { letter, index }];
        setSelected(next);

        // 글자 수가 정답 길이와 같아지면 자동 확인
        if (next.length === answer.length) {
            const typed = next.map(s => s.letter).join("");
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
                    setSelected([]);
                    onFail();
                }, 1000);
            }
        }
    }

    function handleReset() {
        setSelected([]);
        setResult(null);
    }

    return (
        <div className="modal modal_minigame SymAnagramGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        512호 서랍장의 잠금장치
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body sym_game_body">

                    {/* 알파벳 버튼 */}
                    <div className="sym_btns">
                        {letters.map((letter, index) => {
                            const isSelected = !!selected.find(s => s.index === index);
                            return (
                                <button
                                    key={index}
                                    className={`Button Btn_6 sym_btn ${isSelected ? "selected" : ""}`}
                                    onClick={() => handleClick(letter, index)}
                                    disabled={!!result || isSelected}>
                                    {letter}
                                </button>
                            );
                        })}
                    </div>

                    {/* 입력된 순서 표시 */}
                    <div className="sym_display">
                        {Array.from({ length: answer.length }, (_, i) => (
                            <div key={i} className={`sym_slot ${result === "fail" ? "fail" : ""} ${result === "clear" ? "clear" : ""}`}>
                                {selected[i]?.letter ?? ""}
                            </div>
                        ))}
                    </div>

                    {/* 결과 */}
                    {result && (
                        <p className={`sym_result ${result}`}>
                            {result === "clear" ? "열렸다." : "틀렸습니다."}
                        </p>
                    )}

                    {/* 리셋 버튼 */}
                    {!result && (
                        <div className="sym_btn_bottom">
                            <button className="Button Btn_6" onClick={handleReset}>
                                <span>초기화</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default SymAnagramGame;