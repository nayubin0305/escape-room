import { useState } from "react";
import "./CreditModal.css";

const TABS = [
    { id: "bgm", label: "BGM" },
    { id: "sfx", label: "효과음" },
    { id: "img", label: "이미지" },
    { id: "font", label: "폰트" },
];

const CreditModal = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState("bgm");

    return (
        <div className="modal modal_credit" style={{ display: "block" }}>
            <div className="modal_wrap">
                <div className="modal_header">
                    <h3 className="modal_title">저작권 정보</h3>
                    <div className="button_box">
                        <button className="Button modal_close" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>
                <div className="modal_body">
                    <div className="credit_tabs">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                className={`credit_tab ${activeTab === tab.id ? "active" : ""}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {activeTab === "bgm" && (
                        <div className="credit_panel active">
                            <p className="credit_text">본 게임에는 <b>공공누리 [제1유형]</b>으로 개방된 음원을 이용하였습니다.</p>
                            <br />
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13317011&menuNo=200020" target="_blank" rel="noreferrer">E0227_Jealousy_Black sun_Pad Arpeggio Synth_T72</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13316958&menuNo=200020" target="_blank" rel="noreferrer">E0174_Timidity_Before death_Clarinet Piano_T60</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13316889&menuNo=200020" target="_blank" rel="noreferrer">E0105_Love_In the flower garden_Harp Piano_T80</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13317382&menuNo=200020" target="_blank" rel="noreferrer">E0975_Horror_Scarry Sub_ST</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200020&wrtSn=13317046" target="_blank" rel="noreferrer">E0262_Jealousy_Error of mind_Pad Nylon guitar_T72</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13316893&menuNo=200020" target="_blank" rel="noreferrer">E0109_Sorrow_Black eyes_Piano_Strings_T70</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13316934&menuNo=200020" target="_blank" rel="noreferrer">E0150_Sorrow_Child left alone_Piano Nylon guitar_T70</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13316933&menuNo=200020" target="_blank" rel="noreferrer">E0149_Sorrow_Falling leaves_Piano Cello_T75</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200020&wrtSn=13316955" target="_blank" rel="noreferrer">E0171_Sorrow_Time remaining_Piano Percussion_T65</a>
                                {" "}/ <a href="https://gongu.copyright.or.kr/gongu/authr/authr/viewWrtrPage.do?menuNo=200186&authrSn=70197" target="_blank" rel="noreferrer">(재)전주정보문화산업진흥원</a> / 2021
                            </p>
                            <br />
                            <p className="credit_text">
                                해당 저작물들은 <b>공유마당(<a href="https://gongu.copyright.or.kr/" target="_blank" rel="noreferrer">gongu.copyright.or.kr</a>)</b>에서 무료로 내려받을 수 있습니다.
                            </p>
                            <br />
                        </div>
                    )}

                    {activeTab === "sfx" && (
                        <div className="credit_panel active">
                            <p className="credit_text">본 게임에는 <b>코모리님</b>께서 다목적 효과음으로 배포해주신 음원을 이용하였습니다.</p>
                            <br />
                            <p className="credit_text">
                                해당 저작물들은 <b>無料効果音で遊ぼう!(<a href="https://taira-komori.net/freesoundkr.html" target="_blank" rel="noreferrer">taira-komori.net</a>)</b>에서 무료로 내려받을 수 있습니다.
                            </p>
                            <br />
                            <p className="credit_text">
                                ( 도어락 소리는 개발자가 직접 녹음 및 편집하였습니다. )
                            </p>
                            <br />
                        </div>
                    )}

                    {activeTab === "img" && (
                        <div className="credit_panel active">
                            <p className="credit_text">
                                <a href="https://pixabay.com/ko/photos/%EB%B6%80%EB%8F%99%EC%82%B0-%EB%82%B4%EB%B6%80-%EC%A7%91-%EC%82%AC%EC%B9%98-%EC%86%8C%ED%8C%8C-9594332/" target="_blank" rel="noreferrer">Pixabay / 내부</a>
                            </p>
                            <p className="credit_text">
                                <a href="https://pixabay.com/ko/photos/%EC%95%84%ED%8C%8C%ED%8A%B8-%ED%86%B5%EB%A1%9C-%EB%B3%B5%EB%8F%84-%EB%AC%B8-2684824/" target="_blank" rel="noreferrer">Pixabay / SookyungAn</a>
                            </p>
                            <p className="credit_text">
                                <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EA%B1%B4%EB%AC%BC%EC%97%90%EC%84%9C-%EB%AC%B8%EC%9D%B4-%EC%97%B4%EB%A0%A4-%EC%9E%88%EB%8A%94-%EC%97%98%EB%A6%AC%EB%B2%A0%EC%9D%B4%ED%84%B0-SHcQ-AOLI9M?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Unsplash</a> / <a href="https://unsplash.com/ko/@adhitya_2505?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Adhitya Sibikumar</a>
                            </p>
                            <p className="credit_text">
                                <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1162982" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/theujulala-59978/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1162982" target="_blank" rel="noreferrer">TheUjulala</a>
                            </p>
                            <p className="credit_text">
                                <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=4942724" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/sahinsezerdincer-3926228/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=4942724" target="_blank" rel="noreferrer">Şahin Sezer Dinçer</a>
                            </p>
                            <p className="credit_text">
                                <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EB%82%98%EB%AC%B4-%EB%B0%94%EB%8B%A5%EA%B3%BC-%EB%B0%9D%EC%9D%80-%EC%B0%BD%EB%AC%B8%EC%9D%B4-%EC%9E%88%EB%8A%94-%EA%B8%B4-%EB%B9%88-%EB%B3%B5%EB%8F%84-eKrFTQtyy68?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Unsplash</a> / <a href="https://unsplash.com/ko/@maxrahmel?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Max von Rahmel</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=6580519" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/tama66-1032521/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=6580519" target="_blank" rel="noreferrer">Peter H</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%ED%81%B0-%EC%B9%A8%EB%8C%80%EC%99%80-%EB%AF%B8%EB%8B%88%EB%A9%80%ED%95%9C-%EC%9D%B8%ED%85%8C%EB%A6%AC%EC%96%B4%EA%B0%80-%EC%9E%88%EB%8A%94-%ED%98%84%EB%8C%80%EC%A0%81%EC%9D%B8-%EC%B9%A8%EC%8B%A4-Dua0qvBmBtY?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Unsplash</a> / <a href="https://unsplash.com/ko/@adryan_studio?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Puscas Adryan</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1587023" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/qimono-1962238/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1587023" target="_blank" rel="noreferrer">Arek Socha</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1707427" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/sferrario1968-214554/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1707427" target="_blank" rel="noreferrer">Stefano Ferrario</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EC%86%8C%ED%8C%8C%EC%99%80-%ED%85%94%EB%A0%88%EB%B9%84%EC%A0%84%EC%9D%B4-%EC%9E%88%EB%8A%94-%EA%B1%B0%EC%8B%A4-9PRDJ6XRp4c?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Unsplash</a> / <a href="https://unsplash.com/ko/@asus168?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Влад Хмара</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5985432" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/mitrey-16277369/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=5985432" target="_blank" rel="noreferrer">Kiril Ukr</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://pixabay.com/ko//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1497436" target="_blank" rel="noreferrer">Pixabay</a> / <a href="https://pixabay.com/ko/users/josegracia-2864450/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=1497436" target="_blank" rel="noreferrer">José Gracia</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EB%81%9D%EC%97%90-%EB%B9%9B%EC%9D%B4-%EC%9E%88%EB%8A%94-%EC%96%B4%EB%91%90%EC%9A%B4-%ED%84%B0%EB%84%90-QTrMGKyq5pc?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Unsplash</a> / <a href="https://unsplash.com/ko/@y_2m?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noreferrer">Yoji Yoneyama</a>
                            </p>
                            <p className="credit_text">
                               <a href="https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EC%B9%A8%EB%8C%80%EC%99%80-%EC%B1%85%EC%83%81%EC%9D%B4-%EC%9E%88%EB%8A%94-%EB%B3%91%EC%8B%A4-_fdWqec7VRo?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a> / <a href="https://unsplash.com/ko/@zoshuacolah?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Zoshua Colah</a>
                            </p>
                            <br />
                        </div>
                    )}

                    {activeTab === "font" && (
                        <div className="credit_panel active">
                            <p className="credit_text">
                                <a href="https://fonts.google.com/specimen/Hahmlet?query=Hahmlet" target="_blank" rel="noreferrer">Hahmlet</a> / 구글폰트
                            </p>
                            <p className="credit_text">
                                <a href="https://fonts.google.com/specimen/Diphylleia?query=Diphylleia" target="_blank" rel="noreferrer">Diphylleia</a> / 구글폰트
                            </p>
                            <p className="credit_text">
                                <a href="https://fonts.google.com/specimen/East+Sea+Dokdo?query=East+Sea+Dokdo" target="_blank" rel="noreferrer">East Sea Dokdo</a> / 구글폰트
                            </p>
                            <p className="credit_text">
                                <a href="https://fonts.google.com/specimen/Hi+Melody?query=Hi+Melody" target="_blank" rel="noreferrer">Hi Melody</a> / 구글폰트
                            </p>
                            <p className="credit_text">
                                <a href="https://fonts.google.com/noto/specimen/Noto+Sans+KR?query=Noto+Sans+KR&preview.script=Kore&preview.lang=ko_Kore" target="_blank" rel="noreferrer">Noto Sans KR</a> / 구글폰트
                            </p>
                            <p className="credit_text">
                                <a href="https://booth.pm/ko/items/3705899" target="_blank" rel="noreferrer">呪文のフォント</a> / は私（凡崎川豆
                            </p>
                            <p className="credit_text">
                                <a href="https://booth.pm/ko/items/1846052" target="_blank" rel="noreferrer">HEART to DIAMOND font</a> / ニジイロココ
                            </p>
                            <p className="credit_text">
                                <a href="https://213chan.booth.pm/items/6681970" target="_blank" rel="noreferrer">Elien-pop_font</a> / 213chan_font
                            </p>
                            <p className="credit_text">
                                <a href="https://noonnu.cc/font_page/1812" target="_blank" rel="noreferrer">교보문고 손글씨 2025 이유빈</a> / 교보문고
                            </p>
                            <p className="credit_text">
                                <a href="https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?wrtSn=13300207&menuNo=200023" target="_blank" rel="noreferrer">KCC김환기체</a> / 한국저작권위원회
                            </p>
                            <br />
                        </div>
                    )}
                </div>
            </div>
            <div className="modal_wrap_bg" onClick={onClose}></div>
        </div>
    );
};

export default CreditModal;