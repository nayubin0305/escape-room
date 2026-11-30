export function renderDisplayedLine(text, sceneId, type) {
    const parts = text.split(/(♠|♣|♥|◆)/g);
    return parts.map((part, i) => {
        if (["♠", "♣", "♥", "◆"].includes(part)) {
            return <span key={i} style={{ fontFamily: "sans-serif", fontSize: "1em" }}>{part}</span>;
        }
        if (sceneId === "room402_bed_pillow" && /[A-Za-z()+=–-]+/.test(part)) {
            return <span key={i} style={{ fontFamily: "elien" }}>{part}</span>;
        }
        if (sceneId === "corridorB4_start" && type === "sub_a" && /[A-Za-z]+/.test(part)) {
            return <span key={i} style={{ fontFamily: "elien" }}>{part}</span>;
        }
        return part;
    });
}