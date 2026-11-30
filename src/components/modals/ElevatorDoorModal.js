import "./ElevatorModal.css";

const ElevatorDoorModal = ({ currentFloor, onClose, onEnter }) => {
    return (
        <div className="modal modal_elevator" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="Btn_elevator">
                    <div className="Btn_elevator_wrapper">
                        <div className="brushed-strip" />
                        <div className="Button_elevator_label">ELEVATOR</div>
                        <div className="indicator">{currentFloor}</div>
                        <div className="Button_elevator_row">
                            <button className="Button Btn_elevator_arr Button_up" onClick={onEnter}>
                                <span className="material-symbols-outlined">keyboard_arrow_up</span>
                            </button>
                            <button className="Button Btn_elevator_arr Button_down" onClick={onEnter}>
                                <span className="material-symbols-outlined">keyboard_arrow_down</span>
                            </button>
                        </div>
                        <div className="brushed-strip" />
                    </div>
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default ElevatorDoorModal;