import React, { useEffect } from 'react'
import "../LandingPageComponentsCss/HowWeWorkSection.css";
import { CodeXml, Eye, FileText, FolderOpen, MessageSquare, Rocket } from 'lucide-react';

export default function HowWeWorkSection() {
    const elements = [
        {
            id: 1,
            icon: <MessageSquare size={45} strokeWidth={1.8} />,
            title: "Ajánlatkérés",
            description: "Küldd el az elképzeléseidet, hogy megismerhessem a vállalkozásod igényeit."
        },
        {
            id: 2,
            icon: <FileText size={45} strokeWidth={1.8} />,
            title: "Ajánlat",
            description: "48 órán belül elküldöm az árat és a várható elkészítési időt."
        },
        {
            id: 3,
            icon: <FolderOpen size={45} strokeWidth={1.8} />,
            title: "Előkészítés",
            description: "Összegyűjtjük a szükséges tartalmakat, a hiányzókban pedig segítek."
        },
        {
            id: 4,
            icon: <CodeXml size={45} strokeWidth={1.8} />,
            title: "Fejlesztés",
            description: "Az egyeztetett elképzelések alapján elkészítem a vállalkozásodra szabott weboldalt."
        },
        {
            id: 5,
            icon: <Eye size={45} strokeWidth={1.8} />,
            title: "Ellenőrzés",
            description: "Átnézed az elkészült weboldalt, és jelzed, ha szeretnél változtatásokat."
        },
        {
            id: 6,
            icon: <Rocket size={45} strokeWidth={1.8} />,
            title: "Átadás",
            description: "A végső ellenőrzés után élesítem a weboldalt, és átadom a szükséges hozzáféréseket"
        }
    ]

    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showHowWeWork');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenHowWeWork');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])


    return (
        <section className='landingPage-howWeWork' id='hogyan-dolgozunk'>

            <div className='landingPage-howWeWorkTitle'>
                <h2>HOGYAN DOLGOZUNK?</h2>
                <p>Az első egyeztetéstől a kész weboldal átadásáig átlátható folyamat mentén haladunk. Minden lépésnél egyeztetjük a fontos részleteket, hogy a végeredmény megfeleljen az elképzeléseidnek.</p>
            </div>


            <div className='landingPage-howWeWork-IconsContainer'>

                {elements.map((element => (
                    <div className='landingPage-howWeWork-Icon' key={element.id}>

                        <div className='landingPage-howWeWork-iconWrapper'>
                            <i>{element.icon}</i>
                            <span>{element.id}</span>
                        </div>

                        <div className='landingPage-howWeWork-iconText hiddenHowWeWork'>
                            <h3>{element.title}</h3>
                            <p>{element.description}</p>
                        </div>

                    </div>
                )))}

            </div>
        </section>
    )
}
