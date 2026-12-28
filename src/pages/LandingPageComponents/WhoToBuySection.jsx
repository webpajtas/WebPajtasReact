import React, { useEffect } from 'react'
import "../LandingPageComponentsCss/WhoToBuySection.css";
import laptopPic from "../../img/laptopPic.webp";
import websitePic from "../../img/websitePic.webp";
import { MapPin, Rocket, UsersRound } from 'lucide-react';

export default function WhoToBuySection() {
    const leftSideCards = [
        {
            id: 1,
            icon: <Rocket size={21} strokeWidth={1.8} />,
            title: "Induló vállalkozásoknak"
        },
        {
            id: 2,
            icon: <MapPin size={21} strokeWidth={1.8} />,
            title: "Helyi szolgáltatóknak"
        },
        {
            id: 3,
            icon: <UsersRound size={21} strokeWidth={1.8} />,
            title: "Ügyfélszerzésre törekvő vállalkozásoknak"
        }
    ]

    // ------------------------------- Bal oldali rész Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showWhoToBuy');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenWhoToBuy');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    // ------------------------------- Laptop rész Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showWhoToBuyLaptop');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenWhoToBuyLaptop');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
        <section className='landingPage-whoToBuy' id='kinek-ajanljuk'>
            <div className='whoToBuy-leftSide whoToBuyAnimationLeftSide'>
                <div className='whoToBuy-leftSideTexts'>
                    <h2>KINEK SEGÍTHETÜNK?</h2>
                    <h3>Vállalkozásod online jelenléte is megérdemli a figyelmet.</h3>
                    <p>Akár most indítod vállalkozásodat, akár a meglévőt szeretnéd továbbfejleszteni, segítünk olyan online megjelenést kialakítani, amely támogatja üzleti céljaidat.</p>
                </div>

                <div className='whoToBuy-leftSideCards'>
                    {leftSideCards.map((card) => (
                        <div className='whoToBuy-leftSideCards-card hiddenWhoToBuy' key={card.id} style={{ transitionDelay: `${card.id * 80}ms` }}>
                            <i>{card.icon}</i>
                            {card.title}
                        </div>
                    ))}
                </div>

            </div>

            <div className='whoToBuy-rightSide whoToBuyAnimationRightSide hiddenWhoToBuyLaptop'>
                <img className='whoToBuy-rightSide-img' src={laptopPic} alt="Laptop kép" loading='eager' />

                <div className='whoToBuy-rightSide-website'>
                    <img className='whoToBuy-rightSide-website-img' src={websitePic} alt="Weboldal teljes kép" loading='eager' />
                </div>

            </div>
        </section>
    )
}
