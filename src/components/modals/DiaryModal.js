import "./DiaryModal.css";
import { useGame } from "../../context/GameContext";
import Diaries from "../../data/Diaries";

const DiaryModal = ({ onClose, onSelect }) => {
    const { readableItems } = useGame();
                        console.log("readableItems:", readableItems);

    return (
        <div className="modal modal_diary" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <span className="modal_title">일기보관</span>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="diary_items">
                        {readableItems.length === 0 && (
                            <div style={{ color: "#666", textAlign: "center", padding: "30px" }}>
                                획득한 일기가 없습니다.
                            </div>
                        )}
                        {readableItems.map((itemId) => {
                            const diary = Diaries[itemId];
                            if (!diary) return null;
                            return (
                                <div
                                    key={itemId}
                                    className="diary_item"
                                    onClick={() => onSelect(itemId)}
                                >
                                    <div className="diary_info">
                                        <div className="diary_name">{diary.name}</div>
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

export default DiaryModal;