const HintBubble = ({ hint, remaining, showHint, maxAttempts }) => {
    return (
        <div className="hint Bubble_switch">
            <div className="hint_icon">?</div>
            <div className="Bubble">
                {showHint
                    ? hint
                    : `${remaining}회 틀리면 힌트가 노출됩니다. (${remaining}/${maxAttempts})`}
            </div>
        </div>
    );
};

export default HintBubble;