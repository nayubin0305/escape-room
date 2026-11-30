import { useState, useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";
import { renderDisplayedLine } from "../utils/renderText";
import scenes from "../data/scenes";
import narrations, {namedTypes, typeNameMap} from "../data/narrations";
import items from "../data/items";

const TEXT_SPEED_MAP = {
    slow: 120,
    normal: 40,
    fast: 15,
    instant: 0,
};

const DialogBox = () => {
    const { currentSceneId, goToScene, hasItem, selectedItem, isFirstVisit, visitedScenes, setIsNarrationDone, openDiary, settings, setCurrentLine, consumeItem } = useGame();
    const scene = scenes[currentSceneId];

    const selectedItemRef = useRef(selectedItem);
    useEffect(() => {
        selectedItemRef.current = selectedItem;
    }, [selectedItem]);

    // 나레이션
    // const isFirstVisit = !visitedScenes.includes(currentSceneId);
    const lines = narrations[currentSceneId]?.filter(line => {
        if (line.firstVisitOnly) return isFirstVisit;
        if (line.isEndingTitle) return false;
        return true;
    }) ?? [];

    // 타이핑 상태
    const [lineIndex, setLineIndex] = useState(0); // 순번
    const [displayed, setDisplayed] = useState(""); // 노출 텍스트
    const [isTyping, setIsTyping] = useState(false); // 타이핑 ing
    // const [isDone, setIsDone] = useState(false); // 완료되었는지 여부 확인
    const isDone = lines.length === 0 || lineIndex >= lines.length;
    const timerRef = useRef(null);

    const currentLine = lines[lineIndex];
    const lastLine = lines[lines.length - 1];

    // 씬 바뀌면 초기화
    useEffect(() => {
        setLineIndex(0);
        setDisplayed("");
        // setIsDone(false);
    }, [currentSceneId]);

    // 타이핑 효과
    useEffect(() => {
        if (!currentLine) return;

        if (currentLine.type === "modal") {
            const gainItem = scene?.gainItem;
            if (gainItem && items[gainItem]?.isReadable) {
                openDiary(gainItem);
            }
            // 자동으로 다음 줄로 넘어가기
            setLineIndex(prev => prev + 1);
            return;
        }

        const text = currentLine.text;
        const speed = TEXT_SPEED_MAP[settings?.textSpeed ?? "normal"];
        let i = 0;
        setDisplayed("");
        setIsTyping(true);

        function type() {
            if (i < text.length) {
                setDisplayed(text.slice(0, i + 1));
                i++;
                timerRef.current = setTimeout(type, speed);
            } else {
                setIsTyping(false);
            }
        }
        type();

        return () => clearTimeout(timerRef.current);    
    }, [lineIndex, currentSceneId]);

    // 맵 텍스트
    useEffect(() => {
        setCurrentLine(lines[lineIndex] ?? null);
    }, [lineIndex, currentSceneId]);

    // 스킵/다음
    function handleSkip() {
        if (isTyping) {
            // 스킵
            clearTimeout(timerRef.current);
            setDisplayed(currentLine.text);
            setIsTyping(false);
        } else {
            // 다음
            const next = lineIndex + 1;
            if (next < lines.length) {
                setLineIndex(next);
            } else {
                setLineIndex(lines.length);
                // setIsDone(true); // 선택지 노출
                setIsNarrationDone(true);
            }
        }
    }

    // 대화명
    const speakerName = currentLine 
        ? (namedTypes.includes(currentLine.type)
            ? (currentLine.typeName || typeNameMap[currentLine.type])
            : null) 
        : null;
            
    // 문 열림 여부에 따라 선택지 교체
    function resolveChoice(choice) {
        if (!choice.unlockedBy) return choice;

        const rules = Array.isArray(choice.unlockedBy) ? choice.unlockedBy : [choice.unlockedBy];
        // const { visitedScene, label, nextScene, revisitScene } = choice.unlockedBy;
        let resolved = choice;

        for (const rule of rules) {
            const { visitedScene, label, nextScene, revisitScene } = rule;
            if (visitedScenes.includes(visitedScene)) {
                resolved = {
                    ...choice,
                    label,
                    nextScene: revisitScene && visitedScenes.includes(nextScene)
                        ? revisitScene
                        : nextScene,
                    requiredItem: null,
                    nextSceneWithItem: null,
                };
            }
        }

        return resolved;
    }

    // 선택지 - 아이템 체크
    function handleChoice(choice) {
    
        if (choice.requiredItem) {
            if (selectedItemRef.current === choice.requiredItem && choice.nextSceneWithItem) {
                consumeItem(selectedItemRef.current);
                goToScene(choice.nextSceneWithItem);
            } else {
                goToScene(choice.nextScene);
            }
        } else {
            goToScene(choice.nextScene);
        }
    }

    return (
        <div className="DialogBox">
            <div className="Dialog_wrapper">
                {/* 대화명 */}
                {speakerName && (<div className="name_box">{speakerName}</div>)}

                {/* 나레이션 */}
                <div className={`log_text no_scroll ${isDone ? (lastLine?.type ?? "") : (currentLine?.type ?? "")}`} onClick={handleSkip}>
                    {displayed.split("\n").map((line, i) => (
                        <span key={i}>{renderDisplayedLine(line, currentSceneId, currentLine?.type)}<br/></span>
                    ))}
                </div>
                
                {/* 스킵 버튼 */}
                {!isDone && (
                    <button className="skip_btn" onClick={handleSkip}>
                        <span className="material-symbols-outlined">keyboard_arrow_right</span>
                    </button>
                )}
    
                {/* 선택지 버튼 */}
                {isDone && scene?.choices && (
                    <div className="ActionChoices">
                        <div className="Button_wrap">
                            {scene?.choices
                            .filter(choice => {
                                if (choice.hideIfItem) {
                                    if (Array.isArray(choice.hideIfItem)) {
                                        return !choice.hideIfItem.some(itemId => hasItem(itemId));
                                    }
                                    return !hasItem(choice.hideIfItem);
                                }
                                if (choice.hideIfVisited) {
                                    return !visitedScenes.includes(choice.hideIfVisited);
                                }
                                if (choice.showIfVisited) {
                                    return visitedScenes.includes(choice.showIfVisited);
                                }
                                return true;
                            })
                            .map((choice, index) => {
                                const resolved = resolveChoice(choice);
                                return (
                                    <button key={index} className="Button Btn_5"
                                        onClick={() => handleChoice(resolved)}>
                                        {resolved.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DialogBox;