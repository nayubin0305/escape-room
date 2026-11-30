import "./DiaryModal.css";
import { useState } from "react";
import { useGame } from "../../context/GameContext";
import Diaries from "../../data/Diaries";

const StoryViewModal = ({ itemId, onClose }) => {
    const { playEffectSfx } = useGame();
    const [currentPage, setCurrentPage] = useState(0);
    const diary = Diaries[itemId];

    if (!diary) return null;

    const pages = diary.pages;
    const total = pages.length;

    function handlePrev() {
        if (currentPage > 0) {
            playEffectSfx("magazine1"); 
            setCurrentPage(prev => prev - 1);
        }
    }

    function handleNext() {
        if (currentPage < total - 1) {
            playEffectSfx("magazine1"); 
            setCurrentPage(prev => prev + 1);
        }
    }

    // \n을 줄바꿈으로 변환
    function renderText(text) {
        return text.split("\n").map((line, lineIdx) => (
            <span key={lineIdx}>
                {line.split(/(\*\*.*?\*\*)/g).map((part, i) => {
                    if (part.startsWith("**") && part.endsWith("**")) {
                        const word = part.slice(2, -2);
                        return <span key={i} style={{ fontFamily: "Kimhwanki", fontWeight:900 }}>{word}</span>;
                    }
                    return part;
                })}
                <br/>
            </span>
        ));
    }

    return (
        <div className="modal modal_view" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <span className="modal_title">{diary.name}</span>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="view">
                        <div className={`page active ${pages[currentPage].type ?? ""}`}>
                            {pages[currentPage].image && (
                                <div className="diary_page_img">
                                    <img src={`/img/items/${pages[currentPage].image}.png`} alt=""
                                        onError={e => { e.target.style.display = "none"; }} />
                                </div>
                            )}
                            {renderText(pages[currentPage].text ?? pages[currentPage])}
                        </div>
                    </div>
                    {total > 1 && (
                        <div className="view_nav">
                            <button
                                className="view_prev"
                                onClick={handlePrev}
                                disabled={currentPage === 0}
                            >◀</button>
                            <span className="view_num">{currentPage + 1} / {total}</span>
                            <button
                                className="view_next"
                                onClick={handleNext}
                                disabled={currentPage === total - 1}
                            >▶</button>
                        </div>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default StoryViewModal;