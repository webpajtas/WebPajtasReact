import React, { useEffect, useState } from 'react'
import "../LandingPageComponentsCss/PricesSection.css";
import { Check, X } from 'lucide-react';

export default function PricesSection() {
    const [tableVisible, setTableVisible] = useState(false);


    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showPrices');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenPrices');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    const cardDatas = [
        {
            id: 1,
            title: "Alap csomag",
            description: "Egyszerű, bemutatkozó weboldal",
            price: "99.000",
            popular: false,
            buttonText: "Az Alap csomag érdekel",
            list: ["1 oldalas weboldal", "Egyedi megjelenés", "Mobilbarát megjelenés", "Kapcsolatfelvételi űrlap", "Alap SEO beállítás", "Google Search Console beállítása", "Automatikus ajánlatkérési értesítések"]

        },
        {
            id: 2,
            title: "Közepes csomag",
            description: "Többoldalas weboldal bővített funkciókkal",
            price: "129.000",
            popular: true,
            buttonText: "A Közepes csomag érdekel",
            list: ["Minden Alap szolgáltatás", "5 aloldal", "Alap adminisztrációs felület", "Összetettebb kapcsolatfelvételi űrlap", "Oldalankénti SEO beállítások", "Alap Google Analytics beállítása", "Cookie kezelés"]
        },
        {
            id: 3,
            title: "Prémium csomag",
            description: "Összetettebb weboldal extra funkciókkal",
            price: "159.000",
            popular: false,
            buttonText: "A Prémium csomag érdekel",
            list: ["Minden Közepes szolgáltatás", "8 aloldal", "Összetettebb admin felület", "Kulcsszókutatás és részletes SEO beállítások"]
        }
    ]


    const check = <Check size={25} color="#10A1E5" strokeWidth={3} />;
    const checkX = <X size={25} color='#db0e1f' strokeWidth={3} />;

    const tableDatas = [
        {
            label: "Oldalak",
            values: ["1 oldal", "5 aloldal", "8 aloldal"]
        },
        {
            label: "Egyedi megjelenés",
            values: [check, check, check]
        },
        {
            label: "Mobilbarát megjelenés",
            values: [check, check, check]
        },
        {
            label: "Kapcsolatfelvételi űrlap",
            values: ["Alap", "Összetettebb", "Összetettebb"]
        },
        {
            label: "Adminisztrációs felület",
            values: [checkX, "Alap", "Összetettebb"]
        },
        {
            label: "Automatikus értesítés az ajánlatkérésekről",
            values: [check, check, check]
        },
        {
            label: "SEO", values: ["Alap",
                "Részletes", "Kulcsszókutatással"]
        },
        {
            label: "Google Search Console",
            values: [check, check, check]
        },
        {
            label: "Google Analytics",
            values: [checkX, "Alap", "Egyedi mérések"]
        },
        {
            label: "Cookie kezelés",
            values: [checkX, check, check]
        }
    ]



    return (
        <section className='landingPage-prices' id='csomagjaink'>
            <div className='landingPage-prices-topText'>
                <h2>CSOMAGJAINK</h2>
                <p>Találd meg a vállalkozásodhoz illő weboldalcsomagot. Legyen szó egy bemutatkozó oldalról, vagy összetettebb elképzelésekről, segítek megtalálni az igényeidhez és céljaidhoz illő megoldást.</p>
            </div>

            <div className='landingPage-prices-cardsContainer'>

                {cardDatas.map((data) => {
                    return (
                        <div className={`landingPage-prices-card hiddenPrices ${data.popular ? "landingPage-prices-cardPopular" : ""} ${data.popular ? "pricesCardPopularAnimation" : "pricesCardAnimation"}`} key={data.id}>
                            <div className='landingPage-prices-cardText pricesCardTitleAnimation'>
                                <h3>{data.title}</h3>
                                <p>{data.description}</p>
                            </div>


                            <div className='landingPage-prices-cardPrice'>
                                <h3 className='pricesCardTitleAnimation'>{data.price}</h3>
                                <span>Ft-tól</span>
                            </div>


                            <ul className='landingPage-prices-cardList'>
                                {data.list.map((liText) => (
                                    <li key={liText}>{liText}</li>
                                ))}
                            </ul>

                            {data.popular ?
                                // <button className='landingPage-prices-cardButtonPopular'>{data.buttonText}</button>
                                <a href="/#ajanlatkeres" className='landingPage-prices-cardButtonPopular'>{data.buttonText}</a>
                                :
                                // <button className='landingPage-prices-cardButton'>{data.buttonText}</button>
                                <a href='/#ajanlatkeres' className='landingPage-prices-cardButton'>{data.buttonText}</a>}
                        </div>
                    )
                })}



            </div>

            <div className='landingPage-pricesCardsDescription'>

                <button
                    onClick={() => setTableVisible(!tableVisible)}
                >
                    {tableVisible ? "Összehasonlítás bezárása" : "Csomagok összehasonlítása"}
                </button>


                {/* --------- Desktopos táblázatos rész --------- */}
                <div className={`landingPage-pricesCardsDescriptionTable ${tableVisible ? "comparisonTable-open" : ""}`}>

                    <table className='comparisonTable'>
                        <thead>
                            <tr>
                                <th></th>
                                <th>Alap Csomag</th>
                                <th>Közepes Csomag</th>
                                <th>Prémium Csomag</th>
                            </tr>
                        </thead>

                        {/* <tbody>
                            <tr>
                                <th>Oldalak</th>
                                <td>1 oldal</td>
                                <td>5 oldal</td>
                                <td>8 oldal</td>
                            </tr>

                            <tr>
                                <th>Egyedi megjelenés</th>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                            <tr>
                                <th>Mobilbarát megjelenés</th>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                            <tr>
                                <th>Térkép integráció</th>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                            <tr>
                                <th>Kapcsolatfelvételi űrlap</th>
                                <td>Alap</td>
                                <td>Összetettebb</td>
                                <td>Összetettebb</td>
                            </tr>

                            <tr>
                                <th>Admin felület</th>
                                <td><X size={25} color='#db0e1f' strokeWidth={3} /></td>
                                <td>Alap</td>
                                <td>Összetettebb</td>
                            </tr>

                            <tr>
                                <th>Automatikus értesítés az új ajánlatkérésről</th>
                                <td><X size={25} color='#db0e1f' strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                            <tr>
                                <th>SEO</th>
                                <td>Alap</td>
                                <td>Részletes</td>
                                <td>Kulcsszókutatással</td>
                            </tr>

                            <tr>
                                <th>Google Search Console</th>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                            <tr>
                                <th>Google Analytics</th>
                                <td><X size={25} color='#db0e1f' strokeWidth={3} /></td>
                                <td>Alap</td>
                                <td>Egyedi mérések</td>
                            </tr>

                            <tr>
                                <th>Cookie kezelés</th>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                                <td><Check size={25} color="#10A1E5" strokeWidth={3} /></td>
                            </tr>

                        </tbody> */}

                        <tbody>
                            {tableDatas.map((data) => (
                                <tr>
                                    <th>{data.label}</th>
                                    <td>{data.values[0]}</td>
                                    <td>{data.values[1]}</td>
                                    <td>{data.values[2]}</td>
                                </tr>
                            ))}
                        </tbody>


                    </table>

                </div>


                {/* ------- Mobilos kártyás rész -------- */}
                <div className={`landingPage-pricesCardsDescriptionCards ${tableVisible ? "comparisonMobile-open" : ""}`}>


                    {/* Egy sor */}
                    {tableDatas.map((data) => (
                        <div className='landingPage-pricesCardsDescriptionCards-row'>

                            <h4>{data.label}</h4>
                            <div className='landingPage-pricesCardsDescriptionCards-card-container'>

                                {/* 1 kártya */}
                                <div className='landingPage-pricesCardsDescriptionCards-card'>
                                    <span>Alap csomag</span>
                                    <span>{data.values[0]}</span>
                                </div>
                                {/* 2 kártya */}
                                <div className='landingPage-pricesCardsDescriptionCards-card'>
                                    <span>Közepes csomag</span>
                                    <span>{data.values[1]}</span>
                                </div>
                                {/* 3 kártya */}
                                <div className='landingPage-pricesCardsDescriptionCards-card'>
                                    <span>Prémium csomag</span>
                                    <span>{data.values[2]}</span>
                                </div>

                            </div>


                        </div>
                    ))}


                </div>


            </div>


        </section >
    )
}
