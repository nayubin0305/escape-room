import { useGame } from "../../context/GameContext";
import items from "../../data/items";

const ItemModal = () => {
    const { gainedItem, clearGainedItem, itemModalId, closeItemModal } = useGame();

    const activeItem = gainedItem || itemModalId;
    if (!activeItem) return null; // 획득한 아이템 없으면 아무것도 안 보임

    // const item = items[activeItem];
    const activeItemId = typeof activeItem === "object" ? activeItem.id : activeItem;
    const item = items[activeItemId];

    if (!item) return null; 

    function handleClose() {
        clearGainedItem();
        closeItemModal();
    }

    return (
        <div className="modal modal_item" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="img_box">
                    <img 
                        src={`/img/items/${activeItemId}.png`} 
                        alt={item.name}
                        onError={e => { e.target.style.display = "none"; }}
                    />
                </div>
                <div className="text_box">
                    <div className="item_name">{item.name}</div>
                    <div className="item_desc">
                        {item.desc.split("\n").map((line, i) => (
                            <span key={i}>{line}<br/></span>
                        ))}                        
                    </div>
                    {item.maxUses && (
                        <div className="item_use">사용가능 횟수 : {item.maxUses}</div>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={handleClose}></div>
        </div>
    );
};

export default ItemModal;