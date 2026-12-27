import React from 'react'
import "../LandingPageComponentsCss/PricesMaintenanceSection.css";
import { Clock, Headset, Lock } from 'lucide-react';

export default function PricesMaintenanceSection() {
    const cardDatas = [
        {
            id: 1,
            title: "Alap karbantartás",
            description: "Alapvető védelem és működés",
            price: "8.900",
            popular: false,
            list: ["Biztonsági frissítések", "Rendszeres biztonsági mentések", "Felmerülő hibák javítása", "SSL tanusítvány ellenőrzése", "Havi működés tesztelése"]
        },
        {
            id: 2,
            title: "Közepes karbantartás",
            description: "Rendszeres ellenőrzés és kisebb módosítások",
            price: "12.900",
            popular: true,
            list: ["Minden Alap szolgáltatás", "Technikai SEO ellenőrzése", "Betöltési sebesség ellenőrzése és optimalizálása", "Adatbázis ellenőrzése", "60 perc kisebb módosítás", "Havi karbantartási jelentés"]
        },
        {
            id: 3,
            title: "Prémium karbantartás",
            description: "Részletes elemzés és kiemelt támogatás",
            price: "15.900",
            popular: false,
            list: ["Minden Közepes szolgáltatás", "Google Analytics ellenőrzés és havi jelentés", "Google Search Console ellenőrzés és havi jelentés", "Elsőbbségi ügyintézés", "90 perc kisebb módosítás"]
        }
    ]

    return (
        <section className='landingPage-prices-maintenance' id='karbantartas'>

            {/* Bal oldali rész szövegek */}
            <div className='landingPage-prices-maintenanceLeftSide'>

                <div className='landingPage-prices-maintenanceLeftSide-texts'>
                    <h2>WEBOLDAL-KARBANTARTÁS</h2>
                    <h3>Weboldalad hosszú távon is megérdemli a figyelmet.</h3>
                    <p>Egy weboldal elkészítése csak az első lépés. A folyamatos karbantartás segít megőrizni a biztonságos, megbízható működést, és lehetőséget ad arra, hogy a weboldalad a vállalkozásod változó igényeihez igazodjon.</p>
                </div>

                <div className='landingPage-prices-maintenanceLeftSide-labelContainer'>
                    <div className='landingPage-prices-maintenanceLeftSide-label'>
                        <i><Lock size={25} strokeWidth={1.8} /></i>
                        <p>Biztonság és megbízhatóság</p>
                    </div>
                    <div className='landingPage-prices-maintenanceLeftSide-label'>
                        <i><Headset size={25} strokeWidth={1.8} /></i>
                        <p>Folyamatos támogatás</p>
                    </div>
                    <div className='landingPage-prices-maintenanceLeftSide-label'>
                        <i><Clock size={25} strokeWidth={1.8} /></i>
                        <p>Több idő a vállalkozásodra</p>
                    </div>
                </div>


            </div>

            {/* Jobb oldali rész kártyák */}
            <div className='landingPage-prices-maintenanceRightSide'>

                {cardDatas.map((data) => {
                    return (
                        <div className={`landingPage-prices-maintenanceRightSide-card ${data.popular ? "landingPage-prices-maintenanceRightSide-cardPopular" : ""}`} key={data.id}>

                            <div className='landingPage-prices-maintenanceRightSide-cardTopTexts'>

                                <div className='landingPage-prices-maintenanceRightSide-cardTitle'>
                                    <h3>{data.title}</h3>
                                    <p>{data.description}</p>
                                </div>

                                <div className='landingPage-prices-maintenanceRightSide-cardPrice'>
                                    <h3>{data.price} Ft</h3>
                                    <span>/ hó</span>
                                </div>

                            </div>

                            <div className='landingPage-prices-maintenanceRightSide-cardList'>

                                <ul>
                                    {data.list.map((liText, index) => (
                                        <li key={index}>{liText}</li>
                                    ))}
                                </ul>

                            </div>

                            <a href="#ajanlatkeres">Tovább</a>

                        </div>
                    )

                })}

            </div>
        </section>
    )
}
