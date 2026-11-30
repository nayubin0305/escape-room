import endings from "../../data/endings";
import { useGame } from "../../context/GameContext";
import "./EndingModal.css";

function formatDate(ts) {
    const d = new Date(ts);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    const ampm = d.getHours() < 12 ? "오전" : "오후";
    return `${yyyy}.${mm}.${dd} ${ampm} ${hh}:${min}`;
}

const EndingModal = ({ onClose }) => {
    const { collectedEndings } = useGame();
    const endingList = Object.values(endings);

    return (
        <div className="modal modal_ending" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">엔딩수집</h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="end_slots">
                        {endingList.map((ending, index) => {
                            const collected = collectedEndings[ending.id];
                            return (
                                <div key={ending.id} className={`end_slot ${!collected ? "empty" : ""}`}>
                                    <div className="end_num">{index + 1}</div>
                                    <div className="end_info">
                                        <div className="end_img">
                                            {/* {collected && ( */}
                                                <img src={`/img/endings/${ending.id}.jpg`} alt={ending.name}
                                                    onError={e => { e.target.style.display = "none"; }} />
                                            {/* )} */}
                                        </div>
                                        <div className="end_type">{collected ? ending.type : "???"}</div>
                                        <div className="end_name">{collected ? ending.name : "???"}</div>
                                        <div className="end_mate">{collected ? formatDate(collected.timestamp) : ""}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default EndingModal;