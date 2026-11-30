import { useGame } from "../../context/GameContext";
import scenes from "../../data/scenes";
import CircleDialGame from "./CircleDialGame";
import InputGame from "./InputGame";
import DialsGame from "./DialsGame";
import FrameGame from "./FrameGame";
import SymGame from "./SymGame";
import SymNumGame from "./SymNumGame";
import WireGame from "./WireGame";
import RemoteGame from "./RemoteGame";
import DialsNumGame from "./DialsNumGame";
import SymAnagramGame from "./SymAnagramGame";
import SwitchGame from "./SwitchGame";

const MiniGameModal = ({ sceneId, onClose }) => {
    const { goToScene } = useGame();
    
    if (sceneId === "room714_table_circle") { // 714호 일기장 - 원형 다이얼
        const scene = scenes[sceneId];
        return <CircleDialGame 
            sceneId={sceneId}
            onClear={() => 
            goToScene("room714_table_circle_clear")} 
            hint={scene.hint}
            onFail={() => goToScene("room714_table_circle_fail")} 
            onClose={onClose} />;
    }
    if (sceneId === "corridorB3_stairs_switch") { // 지하3층 - 2층 계단 - 스위치
        const scene = scenes[sceneId];
        return <SwitchGame 
            answer={scene.answer}
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("corridorB3_stairs_switch_clear")} 
                onFail={() => goToScene("corridorB3_stairs_switch_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room714_table_input") { // 714호 상자 - 텍스트박스
        const scene = scenes[sceneId];
        return <InputGame 
            answer={scene.answer}
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room714_table_input_clear")} 
                onFail={() => goToScene("room714_table_input_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room402_before_dials") { // 지하2층 402호 문 - 숫자 상하 다이얼
        const scene = scenes[sceneId];
        return <DialsGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room402_before_dials_clear")} 
                onFail={() => goToScene("room402_before_dials_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room402_bookcase_frame") { // 지하2층 402호 액자 - 슬라이드 퍼즐
        const scene = scenes[sceneId];
        return <FrameGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room402_bookcase_frame_clear")} 
                onFail={() => goToScene("room402_bookcase_frame_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room402_bookcase_book_sym") { // 지하2층 402호 책 - 심볼버튼
        const scene = scenes[sceneId];
        return <SymGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room402_bookcase_book_sym_clear")} 
                onFail={() => goToScene("room402_bookcase_book_sym_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room511_before_sym") { // 지하1층 511호 문 - 숫자패드
        const scene = scenes[sceneId];
        return <SymNumGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room511_before_sym_clear")} 
                onFail={() => goToScene("room511_before_sym_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room512_wire") { // 512호 오픈 - 전선
        const scene = scenes[sceneId];
        return <WireGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room512_wire_clear")} 
                onFail={() => goToScene("room512_wire_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room512_tv_sym") { // 512호 리모컨 - 숫자패드
        const scene = scenes[sceneId];
        return <RemoteGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room512_tv_sym_clear")} 
                onFail={() => goToScene("room512_tv_sym_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room512_cupboard_dials") { // 512호 벽장 - 숫자 상하 다이얼
        const scene = scenes[sceneId];
        return <DialsNumGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room512_cupboard_dials_clear")} 
                onFail={() => goToScene("room512_cupboard_dials_fail")} 
                onClose={onClose} />;
    }
    if (sceneId === "room512_drawer_sym") { // 512호 서랍장 - 심볼버튼
        const scene = scenes[sceneId];
        return <SymAnagramGame 
            answer={scene.answer} 
            sceneId={sceneId} 
            hint={scene.hint}  
            onClear={() => 
                goToScene("room512_drawer_sym_clear")} 
                onFail={() => goToScene("room512_drawer_sym_fail")} 
                onClose={onClose} />;
    }
    return null;
};

export default MiniGameModal;