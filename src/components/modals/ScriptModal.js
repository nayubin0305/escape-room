import { useRef, useEffect } from "react";
import { renderDisplayedLine } from "../../utils/renderText";
import { namedTypes, typeNameMap } from "../../data/narrations";
import { useGame } from "../../context/GameContext";
import "./ScriptModal.css";

const ScriptModal = ({ onClose }) => {
    const { scriptLog } = useGame();
    const logWrapRef = useRef(null);

    useEffect(() => {
        if (logWrapRef.current) {
            logWrapRef.current.scrollTop = logWrapRef.current.scrollHeight;
        }
    }, [scriptLog]);

    return (
        <div className="modal modal_script" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">
                        지문기록
                        <span className="ex">최신 20씬까지의 지문이 노출됩니다.</span>
                    </h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body script_log_body">
                    <div className="script_log_wrap" ref={logWrapRef}>
                        {scriptLog.length === 0 && (
                            <div className="script_log_empty">아직 기록이 없습니다.</div>
                        )}
                        {scriptLog.map((entry, sceneIdx) => (
                            <div key={sceneIdx} className="script_log_scene">
                                {entry.lines.map((line, lineIdx) => {
                                    const speakerName = namedTypes.includes(line.type)
                                        ? (line.typeName || typeNameMap[line.type])
                                        : null;
                                    return (
                                        <div key={lineIdx} className={`script_log_line ${line.type}`}>
                                            {speakerName && (
                                                <span className="script_log_speaker">{speakerName} : </span>
                                            )}
                                            <span className="script_log_text">
                                                {line.text.split("\n").map((t, i) => (
                                                    <span key={i}>
                                                        {renderDisplayedLine(t, entry.sceneId, line.type)}
                                                        <br />
                                                    </span>
                                                ))}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default ScriptModal;