import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import scenes from "../data/scenes";
import items from "../data/items";
import narrations from "../data/narrations";
import { useAudio } from "../hooks/useAudio";

// 1. Context 생성 (게임 데이터를 앱 전체에서 쓸 수 있게 하는 그릇)
const GameContext = createContext(null);

// 2. Provider (앱을 감싸는 공급자)
export function GameProvider({ children }) {
    const [currentSceneId, setCurrentSceneId] = useState(() => {
        return localStorage.getItem("room512_currentSceneId") || null;
    });
    const [isFirstVisit, setIsFirstVisit] = useState(true); // 첫 방문
    const navigate = useNavigate(); // 네비게이션
    const [selectedItem, setSelectedItem] = useState(null); // 아이템 클릭
    const [itemModalId, setItemModalId] = useState(null); // 아이템 모달
    const [gainedItemQueue, setGainedItemQueue] = useState([]); // 아이템
    const [isNarrationDone, setIsNarrationDone] = useState(false); // 엘리베이터
    const [gainedDiary, setGainedDiary] = useState(null); // 얻은 일기장
    const [currentLine, setCurrentLine] = useState(null); // 맵 텍스트
    const [loadTrigger, setLoadTrigger] = useState(0); // 불러오기 발생 신호
   
    const [collectedEndings, setCollectedEndings] = useState(() => { // 엔딩수집
        const raw = localStorage.getItem("room512_endings");
        return raw ? JSON.parse(raw) : {};
    });
    
    const [settings, setSettings] = useState(() => { // 설정
        const raw = localStorage.getItem("room512_settings");
        return raw ? JSON.parse(raw) : {
            bgmVolume: 0.5,
            sfxVolume: 0.5,
            textSpeed: "normal",
        };
    });

    const { playBgm, playSfx, updateBgmVolume, updateSfxVolume, stopBgm, playEffectSfx, playSceneSfx, playSubBgm, stopSubBgm, updateSubBgmVolume } = useAudio(settings); // BGM
    

    const [inventory, setInventory] = useState(() => {
        const raw = localStorage.getItem("room512_inventory");
        return raw ? JSON.parse(raw) : [];
    });

    const [visitedScenes, setVisitedScenes] = useState(() => {
        const raw = localStorage.getItem("room512_visited");
        return raw ? JSON.parse(raw) : [];
    });
    
    const [scriptLog, setScriptLog] = useState(() => { // 대화기록
        const raw = localStorage.getItem("room512_scriptLog");
        return raw ? JSON.parse(raw) : [];
    });

    const [failCounts, setFailCounts] = useState(() => { // 오답횟수
        const raw = localStorage.getItem("room512_failCounts");
        return raw ? JSON.parse(raw) : {};
    });

    
    const [readableItems, setReadableItems] = useState(() => { // 일기장
        const raw = localStorage.getItem("room512_readable");
        return raw ? JSON.parse(raw) : [];
    });

    useEffect(() => {
        localStorage.setItem("room512_inventory", JSON.stringify(inventory));
    }, [inventory]);

    useEffect(() => {
        localStorage.setItem("room512_visited", JSON.stringify(visitedScenes));
    }, [visitedScenes]);

    useEffect(() => {
        localStorage.setItem("room512_readable", JSON.stringify(readableItems));
    }, [readableItems]);

    useEffect(() => {
        localStorage.setItem("room512_scriptLog", JSON.stringify(scriptLog));
    }, [scriptLog]);

    useEffect(() => {
        localStorage.setItem("room512_failCounts", JSON.stringify(failCounts));
    }, [failCounts]);

    const CORRIDOR_SCENES = [
        "corridorB4", "corridorB3", "corridorB1", "corridorF1", "room402_before", "room511_before", "room512_start"
    ];


    // BGM 찾기 함수
    function getBgmForScene(sceneId, scene) {
        if (scene.bgm !== null && scene.bgm !== undefined) return scene.bgm;
        const roomId = scene.roomId;
        const startSceneId = Object.keys(scenes).find(id =>
            id.endsWith("_start") && scenes[id].roomId === roomId
        );
        if (startSceneId) return scenes[startSceneId].bgm;
        return null;
    }

    // 오답횟수
    function registerFail(sceneId) {
        setFailCounts(prev => ({
            ...prev,
            [sceneId]: (prev[sceneId] ?? 0) + 1,
        }));
    }

    function resetFailCount(sceneId) {
        setFailCounts(prev => {
            const next = { ...prev };
            delete next[sceneId];
            return next;
        });
    }

    function getFailCount(sceneId) {
        return failCounts[sceneId] ?? 0;
    }

    // 씬 이동 함수
    function goToScene(sceneId, overrideInventory = null, overrideScriptLog = null, skipLog = false) {
        const scene = scenes[sceneId];
        setIsNarrationDone(false);
        if (!scene) return;

        const currentInventory = overrideInventory ?? inventory; 
        const isFirstTimeVisit = !visitedScenes.includes(sceneId);

        // BGM 처리
        if (CORRIDOR_SCENES.some(corridor => sceneId.startsWith(corridor))) {
            playBgm(null); // 복도면 멈춤
        } else if (scene.type === "elevator" || scene.type === "elevator_inside") {
            playBgm(null); 
        // } else if (scene.bgm !== null && scene.bgm !== undefined) {
        } else {
            const bgm = getBgmForScene(sceneId, scene);
            if (bgm) playBgm(bgm);
        }
        // bgm: null이 아닌 undefined면 아무것도 안 함 → 이전 브금 유지

        // 씬 효과음 (최초 방문 시에만)
        if (scene.sfx && isFirstTimeVisit) {
            setTimeout(() => playSceneSfx(scene.sfx), 300); 
        }

        if (scene.subBgm) {
            playSubBgm(scene.subBgm);
        } else {
            stopSubBgm();
        }

        setIsFirstVisit(prev => {
            const visited = visitedScenes;
            return !visited.includes(sceneId);
        });

        localStorage.setItem("room512_currentSceneId", sceneId);
        setCurrentSceneId(sceneId);
        setVisitedScenes(prev => [...new Set([...prev, sceneId])]);

        // 씬에서 아이템 획득
        if (scene.gainItem && !currentInventory.some(i => i.id === scene.gainItem)) {
            const item = items[scene.gainItem];
            setInventory(prev => [...prev, { id: scene.gainItem, remaining: item?.maxUses ?? null }]);
            if (!item?.isReadable) {
                setGainedItemQueue(prev => [...prev, scene.gainItem]);
            }
        }
        if (scene.gainItemExtra && !currentInventory.some(i => i.id === scene.gainItemExtra)) {
            const item = items[scene.gainItemExtra];
            setInventory(prev => [...prev, { id: scene.gainItemExtra, remaining: item?.maxUses ?? null }]);
            if (!item?.isReadable) {
                setGainedItemQueue(prev => [...prev, scene.gainItemExtra]);
            }
        }

        // 일기장 획득
        if (scene.gainItem && items[scene.gainItem]?.isReadable) {
            if (!readableItems.includes(scene.gainItem)) {
                setReadableItems(prev => [...prev, scene.gainItem]);
            }
        }
        if (scene.gainItemExtra && items[scene.gainItemExtra]?.isReadable) { 
            if (!readableItems.includes(scene.gainItemExtra)) {
                setReadableItems(prev => [...prev, scene.gainItemExtra]);
            }
        }

        // 지문 기록 누적
        const lines = narrations[sceneId];
        if (lines && !skipLog) {
            const visibleLines = lines.filter(line => {
                if (line.firstVisitOnly) return isFirstTimeVisit;
                return true;
            });
            if (visibleLines.length > 0) {
                setScriptLog(prev => {
                    const base = overrideScriptLog ?? prev; 
                    const next = [...base, { sceneId, lines: visibleLines }];
                    return next.slice(-20);
                });
            }
        }

        // 엔딩 수집
        if (scene.type === "ending" && !collectedEndings[sceneId]) {
            const next = { ...collectedEndings, [sceneId]: { timestamp: Date.now() } };
            setCollectedEndings(next);
            localStorage.setItem("room512_endings", JSON.stringify(next));
        }
    }

    
    const gainedItem = gainedItemQueue[0] ?? null;

    function clearGainedItem() {
        setGainedItemQueue(prev => prev.slice(1));
    }

    // function clearGainedItem() {
    //     setGainedItem(null);
    // }
    function openDiary(itemId) { setGainedDiary(itemId); }
    function clearGainedDiary() { 
        setGainedDiary(null); 
    }
    function selectItem(itemId) {
        setSelectedItem(itemId);
    }
    function clearSelectedItem() {
        setSelectedItem(null);
    }

    function consumeItem(itemId) {
        const item = items[itemId];
        if (!item) return;
        if (item.maxUses !== null) {
            setInventory(prev =>
                prev.map(i => i.id === itemId ? { ...i, remaining: i.remaining - 1 } : i)
                .filter(i => i.remaining === null || i.remaining > 0)
            );
            clearSelectedItem();
            setLoadTrigger(prev => prev + 1);
        }

        // clearSelectedItem();
    }

    // 세이브 로드
    function loadSave(data) { 
        stopBgm();
        setInventory(data.inventory);
        setVisitedScenes(data.visitedScenes);
        if (data.readableItems) setReadableItems(data.readableItems);
        setFailCounts(data.failCounts ?? {});
        setSelectedItem(null);
        setLoadTrigger(prev => prev + 1);
        // if (data.scriptLog) setScriptLog(data.scriptLog); 
        const loadedScriptLog = data.scriptLog ?? [];
        setScriptLog(loadedScriptLog);
        goToScene(data.currentSceneId, data.inventory, loadedScriptLog, true);
        navigate("/game");
    }

    // 설정
    function updateSettings(newSettings) {
        const next = { ...settings, ...newSettings };
        setSettings(next);
        localStorage.setItem("room512_settings", JSON.stringify(next));
        if (newSettings.bgmVolume !== undefined) updateBgmVolume(newSettings.bgmVolume);
        if (newSettings.sfxVolume !== undefined) {
            updateSfxVolume(newSettings.sfxVolume);
            updateSubBgmVolume(newSettings.sfxVolume);
        }
    }

    // 아이템 있는지 확인
    function hasItem(itemId) {
        return inventory.some(i => i.id === itemId);
    }

    function openItemModal(itemId) { setItemModalId(itemId); }
    function closeItemModal() { setItemModalId(null); }
  
    // 게임 처음부터
    const DEV_MODE = false; // 개발 끝나면 false로

    function startGame() {
        stopBgm();
        stopSubBgm();

        let startInventory = [];
        if (DEV_MODE) {
            startInventory = [
                { id: "Item_knife", remaining: items["Item_knife"]?.maxUses ?? null },
                { id: "Item_keyHome", remaining: items["Item_keyHome"]?.maxUses ?? null },
            ];
        } else {
            localStorage.removeItem("room512_inventory");
            localStorage.removeItem("room512_visited");
            localStorage.removeItem("room512_readable");
            localStorage.removeItem("room512_scriptLog");
            localStorage.removeItem("room512_failCounts"); 
        }

        setInventory(startInventory);
        setVisitedScenes([]);
        setReadableItems([]);
        setScriptLog([]);
        setFailCounts({});
        goToScene("room301_start", startInventory, []); 
        navigate("/game");
    }

    function continueGame() {
        stopBgm();
        stopSubBgm();
        const savedScene = localStorage.getItem("room512_currentSceneId");
        const savedInventory = JSON.parse(localStorage.getItem("room512_inventory") || "[]");
        const savedScriptLog = JSON.parse(localStorage.getItem("room512_scriptLog") || "[]");
        const savedFailCounts = JSON.parse(localStorage.getItem("room512_failCounts") || "{}"); 
        if (savedScene) {
            setScriptLog(savedScriptLog);
            setFailCounts(savedFailCounts);
            goToScene(savedScene, savedInventory, savedScriptLog, true);
            navigate("/game");
        }
    }

    return (
        <GameContext.Provider value={{ currentSceneId, inventory, visitedScenes, goToScene, hasItem, startGame, gainedItem, clearGainedItem, selectedItem, selectItem, clearSelectedItem, consumeItem, itemModalId, openItemModal, closeItemModal, isFirstVisit, isNarrationDone, setIsNarrationDone, readableItems, gainedDiary, clearGainedDiary, openDiary, loadSave, settings, updateSettings, collectedEndings, continueGame, currentLine, setCurrentLine, playSfx, playBgm, stopBgm, playEffectSfx, playSceneSfx, playSubBgm, stopSubBgm, scriptLog, registerFail, resetFailCount, getFailCount, failCounts, loadTrigger }}>
            {children}
        </GameContext.Provider>
    );
}

// 3. 커스텀 훅 (다른 파일에서 쓸 때 편하게)
export function useGame() {
    return useContext(GameContext);
}
