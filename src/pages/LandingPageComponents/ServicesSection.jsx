import React, { useEffect } from 'react'
import "../LandingPageComponentsCss/ServicesSection.css";
import searchEngine from "../../img/services/keresooptimalizalas.webp";
import googleBusiness from "../../img/services/googlecegprofil.jpg";
import maintenance from "../../img/services/karbantartas.jpg";
import website from "../../img/services/website.jpg";
import { CircleUserRound, Laptop, Search, Shield } from 'lucide-react';

export default function ServicesSection() {

    const servicesData = [
        {
            id: 1,
            img: website,
            icon: <Laptop />,
            title: "Weboldal készítés",
            description: "Modern, mobilbarát weboldalak, amelyek bemutatják szolgáltatásaidat, erősítik a vállalkozásod hitelességét, és megkönnyítik az ügyfélszerzést."
        },
        {
            id: 2,
            img: searchEngine,
            icon: <Search />,
            title: "Keresőoptimalizálás",
            description: "A technikai alapoktól a tartalmakig segítek abban, hogy a weboldalad érthető legyen a keresőmotorok számára, és nagyobb eséllyel találjanak rád  potenciális ügyfelek."
        },
        {
            id: 3,
            img: maintenance,
            icon: <Shield />,
            title: "Weboldal karbantartás",
            description: "Frissítések, kisebb módosítások, és technikai ellenőrzések, hogy weboldalad hosszú távon is megfelelően működjön."
        },
        {
            id: 4,
            img: googleBusiness,
            icon: <CircleUserRound />,
            title: "Google Cégprofil",
            description: "Segítek létrehozni, vagy optimalizálni Google Cégprofilodat, hogy a vállalkozásod adatai, szolgáltatásai naprakészen jelenjenek meg."
        }
    ]


    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showServices');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenServices');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])




    return (
        <section className='landingPage-services' id='szolgaltatasok'>

            <div className='landingPage-servicesTitle'>
                <h2>MIVEL FOGLALKOZUNK?</h2>
                <p>A weboldal készítésétől a keresőoptimalizáláson át a folyamatos karbantartásig segítek abban, hogy vállalkozásod profi online megjelenést kapjon, és könnyebben megtalálják a potenciális ügyfelek.</p>
            </div>



            <div className='landingPage-servicesCardsContainer'>

                {servicesData.map((element) => (
                    <div className='landingPage-servicesCard hiddenServices' key={element.id}>
                        <img src={element.img} alt={element.title} loading='lazy' />
                        <div className='landingPage-servicesCard-text'>
                            <i>{element.icon}</i>
                            <h3>{element.title}</h3>
                            <p>{element.description}</p>
                        </div>
                    </div>
                ))}


            </div>
        </section>
    )
}
