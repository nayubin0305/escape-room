import { useState } from "react";
import { useGame } from "../../context/GameContext";
import "./SaveModal.css";
import scenes from "../../data/scenes";

const SLOT_COUNT = 10;
const STORAGE_KEY = "room512_save_";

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

const SaveModal = ({ onClose, isTitlePage = false }) => {
    const { currentSceneId, inventory, visitedScenes, loadSave, readableItems, scriptLog, failCounts } = useGame();
    const [slots, setSlots] = useState(() =>
        Array.from({ length: SLOT_COUNT }, (_, i) => {
            const raw = localStorage.getItem(STORAGE_KEY + i);
            return raw ? JSON.parse(raw) : null;
        })
    );
    const [confirm, setConfirm] = useState(null); // { type, index }

    function handleSave(index) {
        setConfirm({ type: "save", index });
    }

    function handleLoad(index) {
        setConfirm({ type: "load", index });
    }

    function handleDelete(index) {
        setConfirm({ type: "delete", index });
    }

    function handleConfirm() {
        const { type, index } = confirm;
        if (type === "save") {
            const data = {
                currentSceneId,
                inventory,
                visitedScenes,
                readableItems,
                scriptLog,
                failCounts,
                timestamp: Date.now(),
            };
            localStorage.setItem(STORAGE_KEY + index, JSON.stringify(data));
            setSlots(prev => {
                const next = [...prev];
                next[index] = data;
                return next;
            });
        } else if (type === "load") {
            const data = slots[index];
            if (data) {
                loadSave(data);
                onClose();
            }
        } else if (type === "delete") {
            localStorage.removeItem(STORAGE_KEY + index);
            setSlots(prev => {
                const next = [...prev];
                next[index] = null;
                return next;
            });
        }
        setConfirm(null);
    }

    return (
        <div className="modal modal_history" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">기억보관</h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="save_slots">
                        {slots.map((slot, index) => (
                            <div key={index} className="save_slot">
                                <div className="slot_info">
                                    {slot ? (
                                        <>
                                            <div className="slot_scene">{scenes[slot.currentSceneId]?.name ?? slot.currentSceneId}</div>
                                            <div className="slot_mate">{formatDate(slot.timestamp)}</div>
                                        </>
                                    ) : (
                                        <div className="slot_empty">빈 슬롯</div>
                                    )}
                                </div>
                                <div className="slot_btns">
                                    {slot && (
                                        <button className="slot_btn load_btn Bubble_switch" onClick={() => handleLoad(index)}>
                                            <span className="material-symbols-outlined">folder_open</span>
                                            <div className="Bubble">불러오기</div>
                                        </button>
                                    )}
                                    {!isTitlePage && (
                                        <button className="slot_btn save_btn Bubble_switch" onClick={() => handleSave(index)}>
                                            <span className="material-symbols-outlined">save</span>
                                            <div className="Bubble">저장</div>
                                        </button>
                                    )}
                                    {slot && (
                                        <button className="slot_btn del_btn Bubble_switch" onClick={() => handleDelete(index)}>
                                            <span className="material-symbols-outlined">delete</span>
                                            <div className="Bubble">삭제</div>
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>

            {/* 확인 알럿 */}
            {confirm && (
                <div className="modal modal_alert" style={{ display: "block" }}>
                    <div className="modal_wrap">
                        <div className="modal_header">
                            <span className="modal_title">확인</span>
                        </div>
                        <div className="modal_body">
                            <div className="alert_message">
                                {confirm.type === "save" && "저장하시겠습니까?"}
                                {confirm.type === "load" && "불러오시겠습니까?"}
                                {confirm.type === "delete" && "삭제하시겠습니까?"}
                            </div>
                            <div className="alert_btns">
                                <button className="Button Btn_6" onClick={handleConfirm}>확인</button>
                                <button className="Button Btn_6" onClick={() => setConfirm(null)}>취소</button>
                            </div>
                        </div>
                    </div>
                    <div className="modal_wrap_bg" onClick={() => setConfirm(null)}></div>
                </div>
            )}
        </div>
    );
};

export default SaveModal;