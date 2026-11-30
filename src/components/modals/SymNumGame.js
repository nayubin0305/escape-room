import { useState } from "react";
import "./SymNumGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const ANSWER_LENGTH = 4;

const SymNumGame = ({ sceneId, answer, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame()
    const [selected, setSelected] = useState([]); // 누른 순서대로 저장
    const [result, setResult] = useState(null); // null | "clear" | "fail"

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    // 숫자패드 배열 (키보드 숫자패드 배열)
    const pad = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
        ["*", "0", "del"],
    ];

    function handlePress(num) {
        if (result) return;
        if (selected.length >= ANSWER_LENGTH) return;
        playEffectSfx("beep");
        setSelected(prev => [...prev, num]);
    }

    function handleDelete() {
        if (result) return;
        playEffectSfx("beep");
        setSelected(prev => prev.slice(0, -1));
    }

    function handleConfirm() {
        if (result) return;
        if (selected.length < ANSWER_LENGTH) return;

        const typed = selected.join(""); // 타이핑 값을 붙여서 저장
        if (typed === String(answer)) {
            setResult("clear");
            resetFailCount(sceneId);
            setTimeout(() => playEffectSfx("beepbeep"), 300);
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

    // function handleReset() {
    //     setSelected([]);
    //     setResult(null);
    // }

    return (
        <div className="modal modal_minigame SymNumGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        511호 도어락
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body sym_game_body">

                    <div className="sym_panel">
                        {/* 입력 디스플레이 */}
                        <div className="sym_display">
                            {Array.from({ length: ANSWER_LENGTH }, (_, i) => (
                                <div key={i} className={`sym_slot ${result ?? ""}`}>
                                    {selected[i] ?? ""}
                                </div>
                            ))}
                        </div>
    
                        {/* 숫자패드 */}
                        <div className="sym_num_btns">
                            {pad.map((row, ri) =>
                                row.map((key, ci) => {
                                    if (key === null) return <div key={`${ri}-${ci}`} />;
                                    const isDel = key === "del";
                                    return (
                                        <button
                                            key={`${ri}-${ci}`}
                                            className="sym_btn sym_num_btn"
                                            onClick={() => isDel ? handleDelete() : handlePress(key)}
                                            disabled={!!result}
                                        >
                                            <span>{isDel ? "←" : key}</span>
                                        </button>
                                    );
                                })
                            )}
                        </div>
    
                        {/* 결과 */}
                        {result && (
                            <p className={`sym_result ${result}`}>
                                {result === "clear" ? "열렸다." : "틀렸습니다."}
                            </p>
                        )}
    
                        {/* 확인 / 초기화 버튼 */}
                        {!result && (
                            <div style={{ display: "flex", justifyContent: "center" }}>
                                <div className="sym_btn_bottom">
                                    <button className="Button Btn_6" onClick={handleConfirm} disabled={selected.length < ANSWER_LENGTH} >
                                        <span>확인</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default SymNumGame;