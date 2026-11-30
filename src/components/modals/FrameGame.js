import { useState, useEffect } from "react";
import "./FrameGame.css";
import { useGame } from "../../context/GameContext"; 
import { useHintCounter } from "../../hooks/useHintCounter";
import HintBubble from "./HintBubble";

const GOAL = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function isSolvable(arr) {
    let inv = 0;
    for (let i = 0; i < 8; i++)
        for (let j = i + 1; j < 9; j++)
            if (arr[i] && arr[j] && arr[i] > arr[j]) inv++;
    return inv % 2 === 0;
}

function getInitialTiles() {
    let tiles;
    do {
        tiles = [...GOAL].sort(() => Math.random() - 0.5);
    } while (!isSolvable(tiles) || tiles.join() === GOAL.join());
    return tiles;
}

const FrameGame = ({ sceneId, onClear, onFail, onClose, hint }) => {
    const [tiles, setTiles] = useState(() => getInitialTiles());
    const [moveCount, setMoveCount] = useState(0);
    const [status, setStatus] = useState("idle"); // idle | clear
    const { playEffectSfx, getFailCount } = useGame(); 

    const failCount = getFailCount(sceneId);
    const { remaining, showHint, maxAttempts } = useHintCounter(failCount, 0);

    const isClear = tiles.join() === GOAL.join();

    useEffect(() => {
        if (isClear && status !== "clear") {
            setStatus("clear");
            setTimeout(() => playEffectSfx("turning_a_lock2"), 300);
            setTimeout(() => onClear(), 1000);
        }
    }, [tiles]);

    function moveTile(idx) {
        if (status === "clear") return;
        const empty = tiles.indexOf(0);
        const row = Math.floor(idx / 3), col = idx % 3;
        const er = Math.floor(empty / 3), ec = empty % 3;
        if (Math.abs(row - er) + Math.abs(col - ec) === 1) {
            const next = [...tiles];
            [next[idx], next[empty]] = [next[empty], next[idx]];
            setTiles(next);
            setMoveCount(prev => prev + 1);
        }
    }

    return (
        <div className="modal modal_minigame FrameGame" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        액자 퍼즐
                        <HintBubble hint={hint} remaining={remaining} showHint={showHint} maxAttempts={maxAttempts}/>
                        {moveCount >= 10 && status !== "clear" && (
                            <div style={{ textAlign: "center", marginTop: "10px" }}>
                                <button className="Button Btn_6" onClick={() => {
                                    setStatus("clear");
                                    setTimeout(() => playEffectSfx("turning_a_lock2"), 300);
                                    setTimeout(() => onClear(), 1000);
                                }}>
                                    건너뛰기
                                </button>
                            </div>
                        )}
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div className="modal_body frame_game_body">
                    <div className="slider_grid">
                        {tiles.map((v, i) => (
                            <div
                                key={i}
                                className={`tile ${v === 0 ? "empty" : ""}`}
                                onClick={() => v !== 0 && moveTile(i)}
                            >
                                {v !== 0 && (
                                    <img 
                                        src={`/img/game/Item_family_0${v}.jpg`} 
                                        alt={`piece-${v}`}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default FrameGame;