import { useState, useEffect } from "react";
import "./Intro.css";

const Intro = ({ onDone }) => {
    const [step, setStep] = useState(0); // 0: 로고 | 1: 경고문 | 2: 닫힘
    const [logoVisible, setLogoVisible] = useState(true);
    const [warningVisible, setWarningVisible] = useState(false);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        // 자동 진행
        const t1 = setTimeout(() => {
            setLogoVisible(false);
            const t2 = setTimeout(() => {
                setStep(1);
                setWarningVisible(true);
                const t3 = setTimeout(() => {
                    closeIntro();
                }, 3000);
                return () => clearTimeout(t3);
            }, 1500);
            return () => clearTimeout(t2);
        }, 1500);
        return () => clearTimeout(t1);
    }, []);

    function closeIntro() {
        setStep(2);
        setTimeout(() => {
            setVisible(false); 
            onDone();
        }, 800);
    }

    function handleClick() {
        if (step === 0) {
            setLogoVisible(false);
            setStep(1);
            setWarningVisible(true);
            setTimeout(() => closeIntro(), 3000);
        } else if (step === 1) {
            closeIntro();
        }
    }

    if (!visible) return null;

    return (
        <div className="Intro" onClick={handleClick}
            style={{ 
                opacity: step === 2 ? 0 : 1, 
                transition: "opacity 0.8s",
                pointerEvents: step === 2 ? "none" : "auto"
            }}>
            <div className="Intro_bg"></div>

            {/* 로고 */}
            <div className="logo" style={{
                opacity: logoVisible ? 1 : 0,
                transition: "opacity 1.5s"
            }}>
                <h2>방탈출 게임 : 기억</h2>
            </div>

            {/* 경고문 */}
            {warningVisible && (
                <div className="intro_box" style={{
                    opacity: warningVisible ? 1 : 0,
                    transition: "opacity 1.5s"
                }}>
                    <p>본 작품에 등장하는 인물, 명칭, 단체 및 <br className="mob"/>사건은 모두 허구이며 실제와 관계없습니다.</p>
                    <p>특정 종교·정치·이념을 지지하거나 비판할 <br className="mob"/>의도 또한 포함되어 있지 않습니다.</p>
                    <br/>
                    <p>본 게임에는 폭력적 상황과 함께 살인, 자살, <br className="mob"/>자해, 가정폭력에 관한 표현이 포함되어 있습니다.</p>
                    <p>일부 장면은 이용자에게 불편함이나 <br className="mob"/>심리적 불안을 유발할 수 있습니다.</p>
                    <br className="mob"/>
                    <p>해당 내용에 민감한 이용자께서는 <br className="mob"/>플레이 전 참고해 주시기 바랍니다.</p>
                </div>
            )}
        </div>
    );
};

export default Intro;