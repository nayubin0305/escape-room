import { useGame } from "../../context/GameContext";
import narrations from "../../data/narrations";
import "./ElevatorModal.css";

const FLOORS = [
    { id: "F1", label: "1F",  unlockScene: "corridorF1_start", targetScene: "corridorF1_arrive" },
    { id: "B1", label: "B1",  unlockScene: "corridorB1_start", targetScene: "corridorB1_arrive" },
    { id: "B2", label: "B2",  unlockScene: "corridorB2_start", targetScene: "corridorB2_arrive" },
    { id: "B3", label: "B3",  unlockScene: "corridorB3_start", targetScene: "corridorB3_arrive" },
    { id: "B4", label: "B4",  unlockScene: null,               targetScene: "corridorB4_arrive" },
];

const NARRATION_SCENES = {
    "B4": "corridorB4_elevator_up",
    "B3": "corridorB3_elevator_up",
    "B2": "corridorB2_elevator_up",
    "B1": "corridorB1_elevator_up",
    "F1": "corridorF1_elevator_up",
};

const ElevatorInsideModal = ({ currentFloor }) => {
    const { goToScene, visitedScenes } = useGame();

    const sceneId = NARRATION_SCENES[currentFloor];
    const lines = narrations[sceneId] ?? [];

    const isDone = lines.length <= 1;

    function isUnlocked(floor) {
        if (!floor.unlockScene) return true;
        return visitedScenes.includes(floor.unlockScene);
    }

    return (
        <div className="modal modal_elevator" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="Btn_elevator">
                    <div className="Btn_elevator_wrapper">
                        <div className="brushed-strip" />
                        <div className="Button_elevator_label">ELEVATOR</div>
                        <div className="indicator">{currentFloor}</div>

                        {isDone && (
                            <div className="Button_elevator_floors">
                                {FLOORS.map(floor => {
                                    const unlocked = isUnlocked(floor);
                                    const isCurrent = floor.id === currentFloor;
                                    return (
                                        <button
                                            key={floor.id}
                                            className={`Button Btn_elevator_arr Btn_num ${isCurrent ? "lit" : ""}`}
                                            onClick={() => unlocked && goToScene(floor.targetScene)}
                                            disabled={!unlocked}
                                            style={!unlocked ? { display: "none" } : {}}
                                        >
                                            {floor.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        <div className="brushed-strip" />
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg"></div>
        </div>
    );
};

export default ElevatorInsideModal;