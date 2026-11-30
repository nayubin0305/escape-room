import { useState } from "react";
import "./RemoteGame.css";
import { useGame } from "../../context/GameContext"; 
import { useNavigate } from "react-router-dom";
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const ANSWER = "119";
const ANSWER_LENGTH = 3;

const RemoteGame = ({ sceneId, onClear, onFail, onClose, hint }) => {
    const { playEffectSfx, getFailCount, registerFail, resetFailCount } = useGame(); 
    const [selected, setSelected] = useState([]);
    const [result, setResult] = useState(null);
    const [showExitAlert, setShowExitAlert] = useState(false);
    const navigate = useNavigate();

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount);

    const pad = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
        ["deco", "0", "del"],
    ];

    function handlePress(num) {
        if (result) return;
        if (selected.length >= ANSWER_LENGTH) return;
        setSelected(prev => [...prev, num]);
    }

    function handleDelete() {
        if (result) return;
        setSelected(prev => prev.slice(0, -1));
    }

    function handleConfirm() {
        if (result) return;
        if (selected.length < ANSWER_LENGTH) return;

        const typed = selected.join("");
        if (typed === ANSWER) {
            setResult("clear");
            resetFailCount(sceneId);
            setTimeout(() => playEffectSfx("loud_noise"), 300);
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

    function handleReset() {
        setSelected([]);
        setResult(null);
    }

    function handlePowerClick() {
        setShowExitAlert(true);
    }

    function handleExitConfirm() {
        navigate("/");
    }

    return (
        <div className="modal modal_minigame RemoteGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        리모컨
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body remote_body">

                    {/* 디스플레이 */}
                    <div className={`remote_display ${result ?? ""}`}>
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                        {result === "clear" ? "ON"
                            : result === "fail"  ? "ERR"
                            : selected.length === 0 ? "---"
                            : selected.join("").padEnd(ANSWER_LENGTH, "-")}
                    </div>


                    {/* 리모컨 */}
                    <div className="remote_wrap">

                        {/* 상단 장식 */}
                        <div className="remote_top">
                            <div className="remote_led" />
                            <div className="remote_brand">TV</div>
                        </div>

                        {/* 상단 버튼 */}
                        <div className="remote_top_btn">
                            <button className="remote_power_btn" onClick={handlePowerClick} disabled={!!result}>
                                <span className="material-symbols-outlined">power_settings_new</span>
                            </button>
                            <button
                                className="remote_fn_btn"
                                onClick={onClose}
                                disabled={!!result}
                            >
                                <span className="material-symbols-outlined">login</span>
                            </button>
                        </div>

                        {/* 숫자패드 */}
                        <div className="remote_pad">
                            {pad.map((row, ri) =>
                                row.map((key, ci) => {
                                    if (key === null) return <div key={`${ri}-${ci}`} className="remote_key_empty" />;
                                    const isDel = key === "del";
                                    const isDeco = key === "deco";
                                    return (
                                        <button
                                            key={`${ri}-${ci}`}
                                            className={`remote_key ${isDel ? "remote_key_del" : ""} ${isDeco ? "remote_key_deco" : ""}`}
                                            onClick={() => isDel ? handleDelete() : isDeco ? null : handlePress(key)}
                                            disabled={!!result || isDeco}
                                        >
                                            {isDel ? "←" : isDeco ? "채널정보" : key}
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* 하단 버튼 */}
                        <div className="remote_bottom">
                            <div className="btn_col">
                                <button className="remote_fn_btn" disabled>
                                    <span>+</span>
                                    <span>VOL</span>
                                    <span>-</span>
                                </button>
                            </div>
                            <div className="btn_col">
                                <button className="remote_fn_btn" onClick={handleReset} disabled={!!result}>
                                    초기화
                                </button>
                                <button
                                    className={`remote_fn_btn remote_ok_btn ${selected.length >= ANSWER_LENGTH ? "active" : ""}`}
                                    onClick={handleConfirm}
                                    disabled={selected.length < ANSWER_LENGTH || !!result}
                                >
                                    OK
                                </button>
                            </div>
                            <div className="btn_col">
                                <button className="remote_fn_btn" disabled>
                                    <span>+</span>
                                    <span>CH</span>
                                    <span>-</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* 결과 */}
                    {result && (
                        <p className={`remote_result ${result}`}>
                            {result === "clear" ? "채널이 변경됩니다." : "존재하지 않는 채널입니다."}
                        </p>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>

            {showExitAlert && (
                <div className="modal modal_alert" style={{ display: "block" }}>
                    <div className="modal_wrap">
                        <div className="modal_header">
                            <span className="modal_title">경고</span>
                        </div>
                        <div className="modal_body">
                            <div className="alert_message">
                                게임을 종료하시겠습니까?
                            </div>
                            <div className="alert_btns">
                                <button className="Button Btn_6" onClick={handleExitConfirm}>예</button>
                                <button className="Button Btn_6" onClick={() => setShowExitAlert(false)}>아니오</button>
                            </div>
                        </div>
                    </div>
                    <div className="modal_wrap_bg" onClick={() => setShowExitAlert(false)}></div>
                </div>
            )}
        </div>
    );
};

export default RemoteGame;