import { useGame } from "../../context/GameContext";
import { useNavigate } from "react-router-dom";
import "./SettingModal.css";
import { useState } from "react";
import CreditModal from "./CreditModal";

const TEXT_SPEED_OPTIONS = [
    { value: "slow",    label: "느리게" },
    { value: "normal",  label: "보통" },
    { value: "fast",    label: "빠르게" },
    { value: "instant", label: "즉시" },
];

const DEFAULT_SETTINGS = {
    bgmVolume: 0.5,
    sfxVolume: 0.5,
    textSpeed: "normal",
};

const SettingModal = ({ onClose, isTitlePage = false }) => {
    const { settings, updateSettings, playSfx, stopBgm, playBgm, stopSubBgm } = useGame();
    const navigate = useNavigate();
    const [showCredit, setShowCredit] = useState(false);

    function handleReset() {
        updateSettings(DEFAULT_SETTINGS);
    }

    function handleBgmVolume(e) {
        updateSettings({ bgmVolume: parseFloat(e.target.value) });
    }

    function handleSfxVolume(e) {
        updateSettings({ sfxVolume: parseFloat(e.target.value) });
    }

    function handleSfxVolumeEnd(e) {
        playSfx(); 
    }

    function handleTextSpeed(value) {
        updateSettings({ textSpeed: value });
    }

    function handleGoMain() {
        stopBgm();
        stopSubBgm();
        playBgm("E0227_Jealousy_Black_sun_Pad_Arpeggio_Synth_T72");
        navigate("/");
        onClose();
    }

    function getSliderStyle(value) {
        return {
            background: `linear-gradient(to right, var(--color) ${value * 100}%, rgba(255,255,255,0.2) ${value * 100}%)`
        };
    }

    return (
        <div className="modal modal_setting" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">설정</h3>
                    <div className="button_box">
                        <button className="Button reset_btn" onClick={handleReset}>
                            <span className="material-symbols-outlined">refresh</span>
                        </button>
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body">
                    {/* 배경음악 볼륨 */}
                    <div className="setting_item">
                        <label>배경음악</label>
                        <input type="range" min="0" max="1" step="0.01"
                            value={settings.bgmVolume}
                            onChange={handleBgmVolume}
                            style={getSliderStyle(settings.bgmVolume)}
                        />
                    </div>

                    {/* 효과음 볼륨 */}
                    <div className="setting_item">
                        <label>효과음</label>
                        <input type="range" min="0" max="1" step="0.01"
                            value={settings.sfxVolume}
                            onChange={handleSfxVolume}
                            onMouseUp={handleSfxVolumeEnd}
                            style={getSliderStyle(settings.sfxVolume)}
                        />
                    </div>

                    {/* 텍스트 속도 */}
                    <div className="setting_item">
                        <label>텍스트 속도</label>
                        <div className="setting_options">
                            {TEXT_SPEED_OPTIONS.map(opt => (
                                <button
                                    key={opt.value}
                                    className={`Button opt_btn Btn_1 ${settings.textSpeed === opt.value ? "active" : ""}`}
                                    onClick={() => handleTextSpeed(opt.value)}
                                >
                                    <svg><rect x="0" y="0" fill="none" width="100%" height="100%"/></svg>
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 메인으로 */}
                    <div className="setting_item">
                        <label>기타</label>
                        <div className="setting_options">
                            {!isTitlePage && (
                            <button className="Button Btn_1" onClick={handleGoMain}>
                                <svg><rect x="0" y="0" fill="none" width="100%" height="100%"/></svg>
                                메인으로
                            </button>
                            )}
                            <button className="Button Btn_6" onClick={() => setShowCredit(true)}>저작권 보기</button>
                        </div>
                    </div>

                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>

            {showCredit && <CreditModal onClose={() => setShowCredit(false)} />}
        </div>
    );
};

export default SettingModal;