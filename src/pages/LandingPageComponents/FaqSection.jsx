import React, { useEffect, useState } from 'react'
import "../LandingPageComponentsCss/FaqSection.css";

export default function FaqSection() {
    const [openFaq, setOpenFaq] = useState(null)
    const [showFaq, setShowFaq] = useState(false);

    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setShowFaq(true);
                    observer.unobserve(entry.target);
                }
            })
        })

        const faqContainer = document.querySelector('.landingPage-faqCardsContainer');

        if (faqContainer) {
            observer.observe(faqContainer);
        }

        return () => {
            observer.disconnect();
        }
    }, [])

    const faq = [
        {
            id: 1,
            question: "Az baj, ha nem tudom, milyen weboldalra van szükségem?",
            answer: "Semmi probléma, segítek mindenben! Közösen átbeszéljük az elképzeléseidet, és megtaláljuk a vállalkozásodhoz leginkább illő megoldást."
        },
        {
            id: 2,
            question: "Mi történik az ajánlatkérés elküldése után?",
            answer: "Az igényeid alapján személyre szabott ajánlatot küldök, amely tartalmazza a weboldal árát és a várható elkészítési időt. Ha elfogadod az ajánlatot, egyeztetjük a további részleteket és a munka megkezdését."
        },
        {
            id: 3,
            question: "Mennyi idő alatt készül el egy weboldal?",
            answer: "Ez a weboldal összetettségétől, a szükséges funkcióktól és az aktuális leterheltségemtől függ, de egy általános bemutatkozó weboldal elkészítése körülbelül 2-3 hetet vehet igénybe. A pontos határidőt az ajánlatban egyeztetjük."
        },
        {
            id: 4,
            question: "Milyen tartalmakat kell biztosítanom a weboldal elkészítéséhez?",
            answer: "Ha van saját logód, képeid vagy szövegeid, ezeket felhasználom a weboldal elkészítéséhez. Ha még nincs ilyen anyagod, az sem probléma, a szükséges képek és szövegek biztosításában is segítek."
        },
        {
            id: 5,
            question: "Egyedi lesz a weboldalam, vagy sablon alapján készül?",
            answer: "A weboldal megjelenését teljes mértékben a vállalkozásod arculatához, szolgáltatásaihoz és céljaihoz igazítom."
        },
        {
            id: 6,
            question: "Milyen költségekkel jár a weboldal fenntartása?",
            answer: "A domainnév és a tárhely rendszeres költséggel jár: Egy kisebb weboldalnál ezek együttes díja kb. 20 000–26 000 Ft évente. A karbantartás ezen felül opcionális, és segít naprakészen tartani a weboldalt, elvégezni a szükséges technikai ellenőrzéseket és kezelni a kisebb módosításokat."
        },
        {
            id: 7,
            question: "Hogyan történik a domain és a tárhely ügyintézése?",
            answer: "A domain és a tárhely ügyintézését, valamint a szükséges beállításokat is elintézem helyetted, így neked nem kell a technikai részletekkel foglalkoznod. A szükséges adatokat és a kapcsolódó költségeket előre egyeztetjük."
        },
        {
            id: 8,
            question: "Kötelező karbantartási csomagot választanom?",
            answer: "Nem, a karbantartási csomag választása nem kötelező, de hosszú távon erősen ajánlott. Segítségével gondoskodhatunk a rendszeres technikai ellenőrzésekről, a szükséges frissítésekről és a csomagban foglalt tartalmi módosításokról."
        },
        {
            id: 9,
            question: "Mi történik, ha később módosítani szeretném a weboldalamat?",
            answer: "A kisebb módosításokban a választott karbantartási csomagod keretein belül segítek. A csomagban nem szereplő vagy nagyobb fejlesztéseket külön egyeztetjük."
        },
        {
            id: 10,
            question: "Garantálható a Google első helyezése?",
            answer: "Sajnos nem, a Google első helyezése sosem garantálható, mivel a helyezéseket sok tényező befolyásolja. A keresőoptimalizálás eredményei nem jelennek meg azonnal. Az első változások idővel érzékelhetők lehetnek, de a jelentősebb javulás általában több hónapot is igénybe vehet."
        },
        {
            id: 11,
            question: "Mire jó a Google Cégprofil, és tudsz segíteni a beállításában?",
            answer: "A Google Cégprofil segítségével vállalkozásod megjelenhet a Google Keresőben és a Térképen, így a környékeden kereső potenciális ügyfelek könnyebben rád találhatnak. A profil beállításában és alapvető optimalizálásában is segítséget nyújtok."
        },
        {
            id: 12,
            question: "Mobilbarát lesz a weboldalam?",
            answer: "Igen, reszponzív weboldalakat készítek, amelyek mobiltelefonon, tableten és számítógépen is megfelelően jelennek meg és kényelmesen használhatók."
        }
    ];

    const setOpenCard = (id) => {
        setOpenFaq(id === openFaq ? null : id);
    }

    return (
        <section className='landingPage-faq' id='gyakran-ismetelt-kerdesek'>
            <div className='landingPage-faqHeader titleAnimation'>
                <h2>GYAKORI KÉRDÉSEK</h2>
                <p>Összegyűjtöttem a weboldalkészítéssel és a szolgáltatásaimmal kapcsolatban leggyakrabban felmerülő kérdéseket, hogy könnyebben átlásd a folyamatot, és megtaláld a számodra fontos információkat.</p>
            </div>

            <div className='landingPage-faqCardsContainer'>


                {faq.map((item, index) => (
                    <div
                        key={item.id}
                        className={`landingPage-faqCard hiddenFaq 
                        ${showFaq ? "showFaq" : ""}
                        ${openFaq === item.id ? "faqCard-open" : ""}`}
                        style={{ "--faq-delay": `${index * 100}ms` }}>

                        <div className='landingPage-faqCard-header' onClick={() => setOpenCard(item.id)}>
                            <h3>{item.question}</h3>
                            <div className={`faqCard-statusIcon ${openFaq === item.id ? "faqCard-statusIcon-open" : "faqCard-statusIcon-closed"}`}>
                                <span></span>
                                <span></span>
                            </div>
                        </div>

                        <div className='landingPage-faqCard-answear'>
                            <p>{item.answer}</p>
                        </div>

                    </div>
                ))}



            </div>
        </section>
    )
}
