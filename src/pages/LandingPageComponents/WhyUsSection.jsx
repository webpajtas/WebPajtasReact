import React, { useEffect } from 'react'
import cursorImg from "../../img/cursor.png"
import "../LandingPageComponentsCss/WhyUsSection.css";

export default function WhyUsSection() {
    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showWhyUs');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenWhyUs');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
        <section className='landingPage-whyUs' id='miert-minket-valassz'>

            <div className='landingPage-whyUsTitle'>
                <h2>MIÉRT VÁLASSZ MINKET?</h2>
                <p>Nem csak weboldalt készítek, hanem a vállalkozásod céljait is szem előtt tartom. A tervezéstől az átadásig olyan online megjelenésre törekszem amely illeszkedik a vállalkozásodhoz.</p>
            </div>


            <div className='landingPage-whyUsCardsContainer'>

                {/* ---------------------------- 1 kártya ------------------------------ */}
                <div className='landingPage-whyUsCard hiddenWhyUs'>

                    <div className='whyUsCard-first'>
                        <div className='firstCard-border'>
                            <div className='firstCard-container'>
                                <div className='firstCard-header'>
                                    <div className='firstCard-headerPoints'>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <div className='firstCard-headerRow'>
                                        <span></span>
                                    </div>

                                </div>
                                <div className='firstCard-content'>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='landingPage-whyUsCard-text'>
                        <h3>Modern, mobilbarát megjelenés</h3>
                        <p>Weboldalad mobilon, tableten és számítógépen is átlátható, és kényelmesen használható lesz.</p>
                    </div>
                </div>


                {/* ---------------------------- 2 kártya ------------------------------ */}
                <div className='landingPage-whyUsCard hiddenWhyUs'>
                    <div className='whyUsCard-second'>

                        <div className='secondCard-texts'>
                            <p>Ajánlatkérés</p>
                        </div>

                        <div className='secondCard-form' aria-hidden>
                            
                            <div>
                                <p>Példa János</p>
                            </div>
                            <div>
                                <p>peldajanos@gmail.com</p>
                            </div>
                            <div>
                                <p>06301234567</p>
                            </div>

                            <button>Ajánlatot kérek</button>
                        </div>

                        <div className='secondCard-cursor'>
                            <img src={cursorImg} alt="" />
                        </div>

                    </div>

                    <div className='landingPage-whyUsCard-text'>
                        <h3>Üzleti célokra tervezve</h3>
                        <p>A felépítést úgy alakítom ki, hogy bemutassa szolgáltatásaidat, bizalmat építsen és támogassa az ügyfélszerzést.</p>
                    </div>
                </div>

                {/* ---------------------------- 3 kártya ------------------------------ */}
                <div className='landingPage-whyUsCard hiddenWhyUs'>
                    <div className='whyUsCard-third'>

                        <div className='thirdCard-point-container'>

                            <div className='thirdCard-point'>
                                <span></span>
                                <p>1</p>
                                <p>Ajánlat</p>
                            </div>
                            <div className='thirdCard-point'>
                                <span></span>
                                <p>2</p>
                                <p>Előkészítés</p>
                            </div>
                            <div className='thirdCard-point'>
                                <span></span>
                                <p>3</p>
                                <p>Fejlesztés</p>
                            </div>
                            <div className='thirdCard-point'>
                                <span></span>
                                <p>4</p>
                                <p>Átadás</p>
                            </div>

                        </div>

                    </div>

                    <div className='landingPage-whyUsCard-text'>
                        <h3>Átlátható munkafolyamat</h3>
                        <p>Az ajánlatkéréstől a kész weboldal átadásáig előre egyeztetett lépések mentén haladunk, így végig tudni fogod, mire számíthatsz.</p>
                    </div>
                </div>


                {/* ---------------------------- 4 kártya ------------------------------ */}
                <div className='landingPage-whyUsCard hiddenWhyUs'>
                    <div className='whyUsCard-fourth'>

                        <div className='fourthCard-messageBox'>

                            <div className='fourthCard-message-right'>
                                <p>Szia! Ajánlatot szeretnék kérni egy weboldalra, időpontfoglaló rendszerrel a fodrász vállalkozásomnak.</p>
                            </div>

                            <div className='fourthCard-message-left'>
                                <p>Szia! Szuper, beszéljünk meg egy időpontot amikor tudunk beszélni.</p>
                            </div>

                            <div className='fourthCard-message-right'>
                                <p>Rendben, mit szólnál mondjuk csütörtök 16:00-hoz?</p>
                            </div>

                            <div className='fourthCard-message-left'>
                                <p>Tökéletes, akkor 16:00-kor hívlak. Viszlát.</p>
                            </div>

                        </div>

                    </div>
                    <div className='landingPage-whyUsCard-text'>
                        <h3>Személyes együttműködés</h3>
                        <p>Közvetlenül velem egyeztetsz a teljes projekt során, így egyszerűen megoszthatod az elképzeléseidet és gördülékenyen haladhatunk a közös munkával.</p>
                    </div>
                </div>

            </div>
        </section>
    )
}
