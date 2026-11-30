import "./TitlePage.css";
import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import SaveModal from "../components/modals/SaveModal";
import SettingModal from "../components/modals/SettingModal";
import EndingModal from "../components/modals/EndingModal";
import Intro from "../components/Intro";

const TitlePage = () => {
    const {startGame, continueGame, playBgm} = useGame();
    const [showConfirm, setShowConfirm] = useState(false);
    const [modal, setModal] = useState(null); // 'history' | 'ending' | 'setting' | null
    const [introDone, setIntroDone] = useState(false);
    const [showAlert, setShowAlert] = useState(() => {
        return !sessionStorage.getItem("room512_alert_seen");
    });
    function handleAlertClose() {
        sessionStorage.setItem("room512_alert_seen", "true");
        setShowAlert(false);
    }
    const hasSavedGame = !!localStorage.getItem("room512_currentSceneId");

     useEffect(() => {
        // 첫 클릭 시 재생
        function startBgm() {
            playBgm("E0227_Jealousy_Black_sun_Pad_Arpeggio_Synth_T72");
            document.removeEventListener("click", startBgm);
        }
        document.addEventListener("click", startBgm, { once: true });
    }, []);

    return (
        <div className="Body">
            {/* 인트로 */}
            {!introDone && <Intro onDone={() => setIntroDone(true)} />}

            {introDone && showAlert && (
                <div className="modal modal_alert" style={{ display: "block" }}>
                    <div className="modal_wrap">
                        <div className="modal_header">
                            <span className="modal_title">확인사항</span>
                        </div>
                        <div className="modal_body">
                            <div className="alert_message">
                                이 게임에는 자동저장이 없습니다.<br/>
                                반드시 수시로 수동 저장해주세요.<br/><br/>
                                해당 서버에는 데이터공간이 존재하지 않습니다.<br/>
                                세이브 파일은 사용자의 <br/>사용기기에만 저장됩니다.<br/>
                                세이브 파일 삭제 시 복구가 불가합니다.<br/><br/>
                                창을 닫아도 같은 기기 브라우저로 접속 시<br/>이어서 진행이 가능합니다.
                            </div>
                            <div className="alert_btns">
                                <button className="Button Btn_6" onClick={handleAlertClose}>확인했습니다.</button>
                                <button className="Button Btn_6" onClick={() => setShowConfirm(true)}>네?</button>
                            </div>
                        </div>
                    </div>
                    <div className="modal_wrap_bg"></div>
                </div>
            )}

            {introDone && showConfirm && (
                <div className="modal modal_alert" style={{ display: "block" }}>
                    <div className="modal_wrap">
                        <div className="modal_header">
                            <span className="modal_title">자동저장이 없습니다!</span>
                        </div>
                        <div className="modal_body">
                            <div className="alert_message">
                                엔딩분기에서도 자동으로 저장되지 않습니다!<br/>
                                직접 세이브파일을 만들어주셔야 합니다!<br/>
                                확실하게 확인했습니까?
                            </div>
                            <div className="alert_btns">
                                <button className="Button Btn_6" onClick={() => {
                                    setShowConfirm(false);
                                    handleAlertClose();
                                }}>예</button>
                            </div>
                        </div>
                    </div>
                    <div className="modal_wrap_bg"></div>
                </div>
            )}

            <div className="Wrap">
                <div className="Main">
                <div className="title_box">
                    <h2 className="title">방탈출 게임 : 기억</h2>
                    <p>높은 곳으로</p>
                </div>
                <span className="Bar"></span>
                <div className="Button_box">
                    <button className="Button Btn_2" onClick={startGame}>처음부터</button>
                    <button className="Button Btn_2" onClick={continueGame} disabled={!hasSavedGame}>이어서하기</button>
                    <button className="Button Btn_2" onClick={() => setModal('history')}>기억보관</button>
                    <button className="Button Btn_2" onClick={() => setModal('ending')}>엔딩수집</button>
                    <button className="Button Btn_2" onClick={() => setModal('setting')}>설정</button>
                </div>
                </div>
            </div>

            {/* 세이브 로드 모달창 */}
            {modal === 'history' && (
                <SaveModal onClose={() => setModal(null)} isTitlePage={true} />
            )}

            {/* 설정 모달 */}
            {modal === 'setting' && (
                <SettingModal onClose={() => setModal(null)} isTitlePage={true} />
            )}

            {/* 엔딩 수집 모달 */}
            {modal === 'ending' && <EndingModal onClose={() => setModal(null)} />}
        </div>
    );
};

export default TitlePage;