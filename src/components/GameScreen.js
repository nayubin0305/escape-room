import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { renderDisplayedLine } from "../utils/renderText";
import scenes from "../data/scenes";

const GameScreen = () => {
    const { currentSceneId, currentLine } = useGame();
    const scene = scenes[currentSceneId];
    const OFF_SCENES = [
        "room512_start", "room512_right", "room512_left",
        "room512_wire_before", "room512_wire", "room512_wire_fail"
    ];
    const bgImage = OFF_SCENES.includes(currentSceneId)
        ? "/img/bg/off.jpg"
        : scene?.type === "elevator" || scene?.type === "elevator_inside"
        ? "/img/bg/elevator.jpg"
        : scene?.type?.includes("_stairs")
        ? `/img/bg/${scene.type}.jpg`
        : scene?.type === "ending"
        ? `/img/bg/${scene.endingId}.jpg`
        : `/img/bg/${scene?.roomId}.jpg`;
    const [imgError, setImgError] = useState(false);

    // 씬 바뀌면 에러 초기화
    useEffect(() => {
        setImgError(false);
    }, [currentSceneId]);


    return (
        <div className="MapView">
            {/* 배경 이미지 */}
            {!imgError ? (
                <img
                    src={bgImage}
                    alt={scene?.location}
                    onError={() => setImgError(true)}
                />
            ) : (
                <p style={{ color: "#fff" }}>{scene?.location}</p>
            )}

            {/* 서브맵 텍스트 */}
            {(currentLine?.type === "sub_a" || currentLine?.type === "sub_b") && (
                <div className="SubMap">
                    <div className="sub_wrapper">
                        <div className={`text_box text_box_${currentLine.type === "sub_a" ? "1" : "2"}`}>
                            <div className="text">
                                {renderDisplayedLine(
                                    currentLine.text.replace(/[[\]]/g, ""),
                                    currentSceneId,
                                    currentLine.type
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GameScreen;