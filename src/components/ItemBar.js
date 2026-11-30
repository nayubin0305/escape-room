import { useState, useEffect, useRef  } from "react";
import { useGame } from "../context/GameContext";
import items from "../data/items";
import InventoryModal from "./modals/InventoryModal";

// const ITEM_W = 100;
// const GAP = 12;
// const STEP = ITEM_W + GAP;
const TOTAL_SLOTS = 32; // 보여줄 슬롯 수

const ItemBar = () => {
    const { inventory, selectItem, openItemModal, loadTrigger, playEffectSfx } = useGame();
    const [activeIndex, setActiveIndex] = useState(null);
    const [slideIndex, setSlideIndex] = useState(0);
    const [showInventory, setShowInventory] = useState(false)
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 780);
    const [trackWidth, setTrackWidth] = useState(0);

    useEffect(() => {
        setActiveIndex(null);
    }, [loadTrigger]);

    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 780);
        }
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const ITEM_W = isMobile ? 50 : 100;
    const GAP = isMobile ? 8 : 12;
    const STEP = ITEM_W + GAP;

    const trackRef = useRef(null);
    useEffect(() => {
        function measure() {
            if (trackRef.current) {
                setTrackWidth(trackRef.current.offsetWidth);
            }
        }
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [isMobile]);

    const visibleCount = trackWidth > 0 ? Math.floor(trackWidth / STEP) : 4;

    // inventory 아이템 ID → 아이템 데이터로 변환
    // const inventoryItems = inventory.map(id => { return { id, ...items[id] };});
    const inventoryItems = inventory
    .filter(({id}) => !items[id]?.isReadable)
    .map(({id}) => ({ id, ...items[id] }));

    // 슬롯 배열 (아이템 + 빈 슬롯)
    const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => inventoryItems[i] ?? null);

    function handleItemClick(index) {
        if (activeIndex === index) {
            const clickedItem = inventoryItems[index];
            if (clickedItem) openItemModal(clickedItem.id);
        } else {
            playEffectSfx("switch1");
            setActiveIndex(index);
            const clickedItem = inventoryItems[index];
            if (clickedItem) selectItem(clickedItem.id);
        }
    }

    function handlePrev() {
        if (activeIndex > 0) {
            const next = activeIndex - 1;
            setActiveIndex(next);
            selectItem(inventoryItems[next]?.id ?? null);
            if (next < slideIndex) setSlideIndex(prev => prev - 1);
        }
    }

    function handleNext() {
        if (activeIndex < inventoryItems.length - 1) {
            const next = activeIndex + 1;
            setActiveIndex(next);
            selectItem(inventoryItems[next]?.id ?? null);
            if (next >= slideIndex + visibleCount) setSlideIndex(prev => prev + 1); 
        }
    }

    return (
        <div className="ItemBar">
            <button className="Button Btn_6 item_arrow item_prev" onClick={handlePrev}
                disabled={activeIndex === null || activeIndex === 0}>
                <span className="material-symbols-outlined">chevron_left</span>
            </button>

            <div className="item_track_wrap" ref={trackRef}>
                <div className="item_track"
                    style={{ transform: `translateX(-${slideIndex * STEP}px)` }}>
                    {slots.map((item, index) => (
                        <div
                            key={index}
                            className={`item ${item ? "" : "empty"} ${activeIndex === index ? "active" : ""}`}
                            onClick={() => item && handleItemClick(index)}
                        >
                            {item && (
                                <img src={`/img/items/${item.id}.png`} alt={item.name}
                                    onError={e => { e.target.style.display = "none"; }} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <button className="Button Btn_6 item_arrow item_next" onClick={handleNext}
                disabled={inventoryItems.length === 0 || activeIndex === inventoryItems.length - 1}>
                <span className="material-symbols-outlined">chevron_right</span>
            </button>

            {/* 전체보기 버튼 */}
            <button className="Button Btn_6 fullscreen_btn" onClick={() => setShowInventory(true)}>
                <svg width="80" height="80" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* <!-- 왼쪽 위 --> */}
                    <polyline points="15,8 8,8 8,15" stroke="#c8a060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    {/* <!-- 오른쪽 위 --> */}
                    <polyline points="45,8 52,8 52,15" stroke="#c8a060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    {/* <!-- 왼쪽 아래 --> */}
                    <polyline points="8,45 8,52 15,52" stroke="#c8a060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    {/* <!-- 오른쪽 아래 --> */}
                    <polyline points="52,45 52,52 45,52" stroke="#c8a060" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
            </button>

            {showInventory && <InventoryModal onClose={() => setShowInventory(false)} />}
        </div>
    );
};

export default ItemBar;