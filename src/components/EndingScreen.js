import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
import scenes from "../data/scenes";
import "./EndingScreen.css";
import Credits from "../data/Credits";

const CREDIT_ENDINGS = ["ending_happy", "ending_merry_bad"];

const EndingScreen = ({ sceneId }) => {
    const navigate = useNavigate();
    const { stopBgm, stopSubBgm, playBgm } = useGame();
    const scene = scenes[sceneId];
    const isCredit = CREDIT_ENDINGS.includes(sceneId);
    const [showThanks, setShowThanks] = useState(false);

    function handleGoMain() {
        stopBgm();
        stopSubBgm(); //
        playBgm("E0227_Jealousy_Black_sun_Pad_Arpeggio_Synth_T72");
        navigate("/");
    }

    // 배드엔딩 — 단순 텍스트
    if (!isCredit) {
        return (
            <div className="ending_bad_screen">
                <div className="ending_bad_inner" onClick={handleGoMain}>
                    <p className="ending_bad_title">END - {scene.name}</p>
                    <p className="ending_bad_sub">기억해야 하는 것을 찾으셨나요?</p>
                </div>
            </div>
        );
    }

    // 해피/메리배드 — 크레딧
    return (
        <div className="ending_credit_screen">
            {/* 크레딧 스크롤 */}
            {!showThanks && (
                <>
                    <div className="credit_scroll">
                        <div className="credit_scroll_inner" onAnimationEnd={() => setShowThanks(true)}>
                            {Credits.map((item, i) => (
                                <p key={i} className={`credit_line ${item.type ? item.type : ""}`}>
                                    {item.label && <span className="credit_label">{item.label}</span>}
                                    {item.text && <span className="credit_text">{item.text}</span>}
                                </p>
                            ))}
                            <p className="credit_end">— END —</p>
                        </div>
                    </div>

                    {/* 건너뛰기 버튼 */}
                    <button className="credit_skip Button Btn_2" onClick={() => setShowThanks(true)}>
                        건너뛰기
                    </button>
                </>
            )}

            {/* 감사 메시지 */}
            {showThanks && (
                <div className="ending_thanks" onClick={handleGoMain} >
                    <p className="thanks_ending_name">END - {scene.name}</p>
                    <p className="thanks_message">플레이해주셔서 감사합니다</p>
                </div>
            )}
        </div>
    );
};

export default EndingScreen;