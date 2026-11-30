import { useState } from "react";
import { useGame } from "../../context/GameContext";
import items from "../../data/items";
import "./InventoryModal.css";

const InventoryModal = ({ onClose }) => {
    const { inventory } = useGame();
    const [selectedId, setSelectedId] = useState(null);

    const TOTAL_SLOTS = 32;
    const inventoryItems = inventory
    .filter(({id}) => !items[id]?.isReadable)
    .map(({id}) => ({ id, ...items[id] }));
    const slots = Array.from({ length: TOTAL_SLOTS }, (_, i) => inventoryItems[i] ?? null);

    const selectedItem = selectedId ? { id: selectedId, ...items[selectedId] } : null;

    function handleSlotClick(item) {
        if (!item) return;
        if (selectedId === item.id) {
            setSelectedId(null);
        } else {
            setSelectedId(item.id);
        }
    }

    return (
        <div className="modal modal_inventory" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">소지품</h3>
                    <div className="button_box">
                        <div className="inv_weight">{inventory.length} / {TOTAL_SLOTS} 슬롯</div>
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="inv_grid_wrap">
                        <div className="inv_grid">
                            {slots.map((item, index) => (
                                <div
                                    key={index}
                                    className={`inv_slot ${!item ? "empty" : ""} ${selectedId === item?.id ? "active" : ""}`}
                                    onClick={() => handleSlotClick(item)}
                                >
                                    {item && (
                                        <div className="inv_slot_inner">
                                            <img src={`/img/items/${item.id}.png`} alt={item.name}
                                                onError={e => { e.target.style.display = "none"; }} />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="inv_detail">
                        {selectedItem ? (
                            <>
                                <div className="inv_detail_img">
                                    <img src={`/img/items/${selectedId}.png`} alt={selectedItem.name}
                                        onError={e => { e.target.style.display = "none"; }} />
                                </div>
                                <div className="inv_detail_info">
                                    <div className="inv_detail_name">{selectedItem.name}</div>
                                    <div className="inv_detail_desc">
                                        {selectedItem.desc.split("\n").map((line, i) => (
                                            <span key={i}>{line}<br/></span>
                                        ))}
                                    </div>
                                    {selectedItem.maxUses && (
                                        <div className="inv_detail_use">사용가능 횟수 : {selectedItem.maxUses}</div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="inv_detail_empty">아이템을 선택하세요</div>
                        )}
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default InventoryModal;