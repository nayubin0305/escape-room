import "./GamePage.css";
import { useState } from "react";
import { useGame } from "../context/GameContext";
import GameScreen from "../components/GameScreen";
import DialogBox from "../components/DialogBox";
import ItemBar from "../components/ItemBar";
import ItemModal from "../components/modals/ItemModal";
import MiniGameModal from "../components/modals/MiniGameModal";
import scenes from "../data/scenes";
import ElevatorDoorModal from "../components/modals/ElevatorDoorModal";
import ElevatorInsideModal from "../components/modals/ElevatorInsideModal";
import StoryViewModal from "../components/modals/StoryViewModal";
import DiaryModal from "../components/modals/DiaryModal";
import SaveModal from "../components/modals/SaveModal";
import SettingModal from "../components/modals/SettingModal";
import EndingScreen from "../components/EndingScreen";
import ScriptModal from "../components/modals/ScriptModal";

const WARNING_SCENES = {
    "room511_sink": "⚠ 선택지에 따라 일부 엔딩에 접근이 불가해집니다.",
    "room511_sink_choice": "⚠ 선택지에 따라 일부 엔딩에 접근이 불가해집니다.",
    "room714_pool": "중요한 선택을 앞두고 있습니다. 신중히 결정해주세요.",
    "room714_pool_after": "중요한 선택을 앞두고 있습니다. 신중히 결정해주세요.",
    "room714_pool_key": "중요한 선택을 앞두고 있습니다. 신중히 결정해주세요.",
    "room511_table": "중요한 선택을 앞두고 있습니다. 신중히 결정해주세요.",
    "room511_fridge_makgeolli": "중요한 선택을 앞두고 있습니다. 신중히 결정해주세요.",
    "corridorF1_start": "가장 낮은 곳의 거울을 향하여",
    "corridorB4_mirror": "⚠ 엔딩 분기입니다. 진행 전 꼭 저장해주세요.",
};

const GamePage = () => {
    const { currentSceneId, goToScene, isNarrationDone, gainedDiary, clearGainedDiary, visitedScenes } = useGame();
    const [modal, setModal] = useState(null);
    const [selectedDiary, setSelectedDiary] = useState(null);
    const scene = scenes[currentSceneId];

    if (!currentSceneId) return <div>메인으로 돌아가주세요</div>;

    // 엔딩 크레딧
    if (scene?.type === "ending" && isNarrationDone) {
        return <EndingScreen sceneId={currentSceneId} />;
    }

    return (
        <div className="Body">
            <div className="Wrap">
                <div className="Game">

                    <div className="Top_wrapper">
                        <div className="left_col">
                        </div>
                        <div className="right_col">
                            <button className="Button Btn_6 Btn_script" onClick={() => setModal('script')}>지문기록</button>
                            <button className="Button Btn_6 Btn_diary" onClick={() => setModal('diary')}>일기보관</button>
                            <button className="Button Btn_6 Btn_history" onClick={() => setModal('history')}>기억보관</button>
                            <button className="Button Btn_6 Btn_setting" onClick={() => setModal('setting')}>
                                <span className="material-symbols-outlined">manufacturing</span>
                            </button>
                        </div>
                    </div>

                    <div className="Content_wrapper">
                        <GameScreen/>
                    </div>

                    <div className="Bottom_wrapper">
                        <DialogBox key={currentSceneId}/>
                        <ItemBar/>
                    </div>

                    {WARNING_SCENES[currentSceneId] && 
                        !(currentSceneId === "room511_sink_choice" && visitedScenes.includes("room512_before")) && (
                        <div className={`EndingWarningBanner ${currentSceneId}`}>
                            {WARNING_SCENES[currentSceneId]}
                        </div>
                    )}
                </div>
            </div>

            {/* 아이템 확대 */}
            <ItemModal/>

            {/* 일기장 뷰 */}
            {/* 획득 시 */}
            {gainedDiary && (
                <StoryViewModal
                    itemId={gainedDiary}
                    onClose={clearGainedDiary}
                />
            )}
            {/* 선택 시 */}
            {selectedDiary && (
                <StoryViewModal
                    itemId={selectedDiary}
                    onClose={() => setSelectedDiary(null)}
                />
            )}

            {/* 자료 - 일기장 리스트 */}
            {modal === 'diary' && (
                <DiaryModal
                    onClose={() => setModal(null)}
                    onSelect={(itemId) => {
                        setModal(null);
                        setSelectedDiary(itemId);
                    }}
                />
            )}

            {/* 미니게임 */}
            {scene?.type === "minigame" && (
                <MiniGameModal
                    sceneId={currentSceneId}
                    onClose={() => goToScene(scene.cancelScene)}
                />
            )}

            {/* 엘리베이터 */}
            {scene?.type === "elevator" && isNarrationDone && (
                <ElevatorDoorModal
                    currentFloor={scene.floor}
                    onClose={() => goToScene(scene.cancelScene)}
                    onEnter={() => goToScene(`corridor${scene.floor}_elevator_up`)}
                />
            )}
            {scene?.type === "elevator_inside" && isNarrationDone && (
                <ElevatorInsideModal currentFloor={scene.floor} />
            )}

            {/* 세이브 로드 모달창 */}
            {modal === 'history' && (
                <SaveModal onClose={() => setModal(null)} />
            )}

            {/* 설정 모달 */}
            {modal === 'setting' && (
                <SettingModal onClose={() => setModal(null)} />
            )}

            {/* 지문기록 */}
            {modal === 'script' && (
                <ScriptModal onClose={() => setModal(null)} />
            )}

        </div>
    );
};

export default GamePage;