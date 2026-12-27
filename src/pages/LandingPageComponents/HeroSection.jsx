import React from 'react'
import "../LandingPageComponentsCss/HeroSection.css";
import heroImg from "../../img/heroImg.webp";
import { ReceiptText, Search, TabletSmartphone } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className='landingPage-hero'>
            <div className='landingPage-hero-content' id='hero'>

                <p>MODERN WEBOLDAL VÁLLALKOZÁSODNAK</p>

                <h1>Weboldal amely <span>képviseli vállalkozásodat</span> - és segít új ügyfeleket szerezni.</h1>

                <h2>Modern, személyre szabott weboldalakat készítek vállalkozásoknak amelyek bemutatják szolgáltatásaikat, és ügyfeleket szereznek.</h2>

                <div className='landingPage-hero-cta'>
                    <a href="#ajanlatkeres"><button className='landingPage-hero-cta-first'>Ingyenes ajánlatkérés</button></a>
                    <a href="tel:+36309546701"><button className='landingPage-hero-cta-second'>+36 30 954 6701</button></a>
                </div>

                <div className='landingPage-hero-functions'>
                    <div className='landingPage-hero-functions-group'>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><TabletSmartphone strokeWidth={2} /></i>
                            <p>Mobilbarát weboldal</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><ReceiptText strokeWidth={2} /></i>
                            <p>Ingyenes ajánlatkérés</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><Search strokeWidth={2} /></i>
                            <p>Keresőoptimalizálás</p>
                        </div>
                        {/* <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>1-2 hét alatt kész</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>AI mentes</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>Laptopon is jó</p>
                        </div> */}
                    </div>
                    <div aria-hidden className='landingPage-hero-functions-group'>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><TabletSmartphone strokeWidth={2} /></i>
                            <p>Mobilbarát weboldal</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><ReceiptText strokeWidth={2} /></i>
                            <p>Ingyenes ajánlatkérés</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i><Search strokeWidth={2} /></i>
                            <p>Keresőoptimalizálás</p>
                        </div>
                        {/* <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>1-2 hét alatt kész</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>AI mentes</p>
                        </div>
                        <div className='landingPage-hero-functions-groupCard'>
                            <i class="bi bi-brightness-low"></i>
                            <p>Laptopon is jó</p>
                        </div> */}
                    </div>
                </div>


            </div>
            <div className='landingPage-hero-image'>
                <img src={heroImg} alt="" />
            </div>
        </section>
    )
}
