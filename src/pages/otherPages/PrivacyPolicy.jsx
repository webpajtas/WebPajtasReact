import React from 'react'
import "../otherPagesCss/PrivacyPolicy.css";
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {

    // 9-edik és 1 fejezetnél modositani
    const privacySections = [
        {
            id: "1",
            title: "1. Az adatkezelő",
            paragraphs: [
                "A webpajtas.hu weboldalon megadott személyes adatok adatkezelője Poráczki Zsolt (a továbbiakban: Adatkezelő).",
                "Megnevezés | Adat",
                "Név: Poráczki Zsolt",
                "Jogállás: Egyéni vállalkozó",
                "Márkanév, weboldal: WebPajtás – webpajtas.hu",
                "Székhely: [SZÉKHELY HAMAROSAN]",
                "Egyéni vállalkozói nyilvántartási szám: [NYILVÁNTARTÁSI SZÁM HAMAROSAN]",
                "Adószám: [ADÓSZÁM HAMAROSAN]",
                "E-mail: info@webpajtas.hu",
                "Telefon: +36 30 954 6701",
                "Az Adatkezelő adatvédelmi tisztviselőt nem jelölt ki, mert erre a GDPR 37. cikke alapján jelenlegi tevékenysége mellett nem köteles. Adatvédelmi kérdéseivel a fenti elérhetőségeken fordulhat hozzá."
            ]
        },
        {
            id: "2",
            title: "2. A tájékoztató hatálya és jogszabályi háttere",
            paragraphs: [
                "Ez a tájékoztató azt mutatja be, hogyan kezeli az Adatkezelő a személyes adatokat a webpajtas.hu ajánlatkérő űrlapja, az azt követő kapcsolattartás és az esetleges megbízás során.",
                "- A WebPajtás elsősorban vállalkozásoknak szól. A tájékoztató a vállalkozások képviselőire és kapcsolattartóira, az egyéni vállalkozókra, valamint a saját nevében érdeklődő magánszemélyekre egyaránt vonatkozik.",
                "- A weboldalon kizárólag ajánlatkérő űrlap működik. Az űrlap elküldése nem minősül megrendelésnek.",
                "- A weboldalon nincs regisztráció, hírlevél, hozzászólási lehetőség, élő csevegés és webáruház.",
                "Alkalmazott jogszabályok:",
                "- az Európai Parlament és a Tanács (EU) 2016/679 rendelete (általános adatvédelmi rendelet, GDPR);",
                "- az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.);",
                "- az elektronikus kereskedelmi szolgáltatások, valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről szóló 2001. évi CVIII. törvény (Ekertv.);",
                "- a Polgári Törvénykönyvről szóló 2013. évi V. törvény (Ptk.);",
                "- az adózás rendjéről szóló 2017. évi CL. törvény (Art.) és az általános forgalmi adóról szóló 2007. évi CXXVII. törvény (Áfa tv.) – számlázás esetén.",
                "Fogalmak: személyes adat minden, azonosított vagy azonosítható természetes személyre vonatkozó információ. A jogi személyek adatai (pl. cégnév, céges adószám) önmagukban nem személyes adatok, az egyéni vállalkozó adatai viszont igen. Adatkezelő az, aki az adatkezelés célját és eszközeit meghatározza; adatfeldolgozó az, aki az Adatkezelő nevében kezeli az adatokat.",
                "Az Adatkezelő a GDPR 5. cikkében rögzített elveket követi: jogszerűség és átláthatóság, célhoz kötöttség, adattakarékosság, pontosság, korlátozott tárolhatóság, bizalmas jelleg és elszámoltathatóság."
            ]
        },
        {
            id: "3",
            title: "3. Ajánlatkérés az űrlapon",
            paragraphs: [
                "Az ajánlatkérő űrlapon megadott adatokat az Adatkezelő az ajánlat elkészítéséhez és a kapcsolattartáshoz használja.",
                "3.1. Kezelt adatok",
                "Űrlapmező | Mire szolgál",
                "Teljes név | azonosítás, megszólítás",
                "E-mail cím | visszaigazolás, ajánlat megküldése, egyeztetés",
                "Telefonszám | telefonos egyeztetés",
                "Kapcsolatfelvétel módja (telefon vagy e-mail) | a választott csatorna használata",
                "Vállalkozás neve | az ajánlat címzettjének azonosítása",
                "Vállalkozás tevékenysége | az ajánlat testreszabása",
                "Érdeklődés: weboldal csomag (választós) | az ajánlat tartalmának összeállítása",
                "Érdeklődés: karbantartási csomag (választós) | az ajánlat tartalmának összeállítása",
                "A weboldal legfőbb célja (több is választható) | az igény felmérése",
                "Extra szolgáltatások igénye (több is választható) | az igény felmérése",
                "További elképzelések, kérdések (nem kötelező, szabad szöveg) | kérdések megválaszolása, az igény pontosítása",
                "A kötelező mezőket az űrlap csillag (*) jelöléssel jelöli; a szabad szöveges mező (További elképzelések, kérdések) nem kötelező.",
                "Az űrlap beküldésekor a megadott adatok mellett az elküldés időpontja is rögzül az adatbázisban (az ajánlatkérés nyilvántartása és a megőrzési határidő követése céljából); IP-cím külön adatbázismezőként nem kerül mentésre.",
                "Kérjük, a szabad szöveges mezőbe ne írjon különleges adatot (pl. egészségi állapotra vonatkozó információt), és más személy adatát se adja meg, ha erre nem jogosult.",
                "3.2. Az adatok útja",
                "1. Az űrlap elküldésekor a megadott adatok a weboldal adatbázisába kerülnek.",
                "2. Az Adatkezelő automatikus értesítő e-mailt kap az ajánlatkérésről.",
                "3. Ön automatikus visszaigazoló e-mailt kap a megadott e-mail címre.",
                "4. Az Adatkezelő az Ön által választott módon, telefonon vagy e-mailben veszi fel Önnel a kapcsolatot.",
                "3.3. Jogalapok",
                "Ön milyen minőségben kér ajánlatot? | Jogalap (GDPR 6. cikk (1) bekezdés)",
                "Saját nevében (egyéni vállalkozóként vagy magánszemélyként) | b) pont: a szerződés megkötése előtt, az Ön kérésére tett lépések",
                "Vállalkozás vagy szervezet képviselőjeként, kapcsolattartójaként | f) pont: az Adatkezelő és az Ön által képviselt szervezet jogos érdeke",
                "Az érdekmérlegelés összefoglalója (f) pont):",
                "- Jogos érdek: az ajánlatkérés megválaszolása és az ajánlat elkészítése.",
                "- Szükségesség: név és elérhetőség nélkül az ajánlat nem küldhető el és nem egyeztethető.",
                "- Arányosság: az adatkezelést Ön kezdeményezi, jellemzően üzleti kapcsolattartási adatokkal. A megőrzés korlátozott, és Ön tiltakozhat (9. pont).",
                "Az adatszolgáltatás önkéntes, de a kötelező adatok nélkül ajánlat nem készíthető. Az Adatkezelő az űrlap adatait nem használja hírlevélre vagy reklámcélú megkeresésre. Automatizált döntéshozatal és profilalkotás nem történik."
            ]
        },
        {
            id: "4",
            title: "4. Megbízás, számlázás, könyvelés",
            paragraphs: [
                "Ez a pont csak akkor alkalmazandó, ha az ajánlat alapján megbízás jön létre.",
                "Tevékenység | Kezelt adatok | Jogalap (GDPR 6. cikk (1) bekezdés)",
                "Szerződés megkötése, teljesítése, kapcsolattartás | a szerződő fél vagy képviselője neve és elérhetősége, a megbízás tartalma | saját nevében szerződő félnél b) pont; vállalkozás képviselőjénél, kapcsolattartójánál f) pont",
                "Számla kiállítása | a vevő neve, címe, adószáma (ha van), a számla tartalma | c) pont: jogi kötelezettség (Áfa tv.)",
                "Könyvelés, adózás | számlák és más bizonylatok adatai | c) pont: jogi kötelezettség (Art.)",
                "A számlázáshoz az Adatkezelő a Számlázz.hu szolgáltatást tervezi használni. A Számlázz.hu csak akkor kap adatot, ha ténylegesen számla készül. A kiállított számlák adatairól jogszabály alapján adatszolgáltatás történik a Nemzeti Adó- és Vámhivatal (NAV) felé."
            ]
        },
        {
            id: "5",
            title: "5. Meddig őrizzük meg az adatokat?",
            paragraphs: [
                "Adatkör | Megőrzés ideje | Indok",
                "Ajánlatkérés, amelyből nem lesz megbízás (adatbázis és levelezés) | az utolsó kapcsolatfelvételtől 12 hónap | az ajánlat egyeztetése és utánkövetése",
                "Megbízás esetén a szerződés és a kapcsolódó levelezés | a szerződés megszűnésétől 5 év | általános elévülési idő (Ptk. 6:22. §); jogos érdek az igények érvényesítéséhez, illetve védelméhez",
                "Számlák és adózási bizonylatok | az adó megállapításához való jog elévüléséig: főszabály szerint 5 év annak az évnek a végétől, amelyben az adóról bevallást kellett tenni | jogi kötelezettség (Art. 202. §)",
                "Automatikus értesítő és visszaigazoló e-mailek | az ajánlatkéréssel azonos ideig | ugyanaz, mint az ajánlatkérésnél",
                "Biztonsági mentések | a tárhelyszolgáltató automatikus biztonsági mentési ciklusa szerint (a mentések felülírásáig) | a törölt adat a mentési ciklus lejártával tűnik el a mentésekből is",
                "Az egyéni vállalkozó nem tartozik a számviteli törvény hatálya alá, ezért a bizonylatokra az adójogi elévülési idő irányadó. Az elévülés törvényben meghatározott esetekben meghosszabbodhat. A megőrzési idő leteltével az Adatkezelő törli az adatokat az adatbázisból és a levelezésből."
            ]
        },
        {
            id: "6",
            title: "6. Adatfeldolgozók, címzettek, adattovábbítás",
            paragraphs: [
                "Az Adatkezelő az alábbi adatfeldolgozók igénybevételét tervezi.",
                "Adatfeldolgozó | Feladat | Adatai",
                "Rackhost Zrt. | a weboldal, az adatbázis és a levelezés tárolása, valamint az e-mailek küldése | 6722 Szeged, Tisza Lajos körút 41.; cégjegyzékszám: 06-10-000489; adószám: 25333572-2-06; info@rackhost.hu",
                "KBOSS.hu Kft. (Számlázz.hu) – csak számlázás esetén | számlakiállítás | 1031 Budapest, Záhony utca 7.; cégjegyzékszám: 01-09-303201; adószám: 13421739-2-41; info@szamlazz.hu",
                // "[KÜLSŐ KÖNYVELŐ – ha lesz, adatfeldolgozóként felveendő] | könyvelés | [NÉV, SZÉKHELY, ELÉRHETŐSÉG – kitöltendő]",
                "A Rackhost adatfeldolgozói nyilatkozata szerint az adatokat elsődlegesen az Európai Gazdasági Térségen (EGT) belül kezelik.",
                "Google Ireland Limited / Google LLC – csak statisztikai hozzájárulás esetén | látogatottsági statisztika (Google Analytics 4) | Gordon House, Barrow Street, Dublin 4, Írország / 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA",
                "Egyéb címzettek: a NAV (számlaadatok, adóellenőrzés), valamint jogszabály alapján megkereső bíróság vagy hatóság.",
                "Harmadik országba továbbítás: az ajánlatkérő űrlap adatait az Adatkezelő nem továbbítja az EGT-n kívülre. Amennyiben Ön hozzájárul a statisztikai sütikhez, a Google Analytics 4 használata során az Amerikai Egyesült Államokba is történhet adattovábbítás (részletek a 11. pontban)."
            ]
        },
        {
            id: "7",
            title: "7. Külső technikai elemek",
            paragraphs: [
                "7.1. Google Fonts",
                "A betűtípusokat a webpajtas.hu saját tárhelyéről szolgáljuk ki, ezért a betöltésükkor a látogató böngészője nem küld adatot a Google-nek.",
                "7.2. Lucide ikonok",
                "Az oldal ikonjai a Lucide ikonkönyvtárból származnak, amely helyben, a weboldal részeként töltődik be. Ehhez nem kapcsolódik külön adatfeldolgozó vagy adattovábbítás.",
                "7.3. Szervernaplók",
                "A tárhelyszolgáltató szervere a biztonság és a hibakeresés érdekében naplózhatja a kéréseket (például az IP-címet, az időpontot, a meglátogatott oldalt és a böngésző adatait). Erre a jogos érdekünk miatt van szükség, a naplók pedig a tárhelyszolgáltató beállításai szerint automatikusan törlődnek."
            ]
        },
        {
            id: "8",
            title: "8. Adatbiztonság",
            paragraphs: [
                "Az Adatkezelő a kockázatokkal arányos technikai és szervezési intézkedésekkel védi a személyes adatokat (GDPR 32. cikk).",
                "- A weboldal HTTPS-kapcsolaton érhető el, az űrlap adatai titkosítva jutnak a szerverre.",
                "- Az adatbázishoz és a postafiókhoz csak az Adatkezelő és a szükséges mértékben az adatfeldolgozói férnek hozzá.",
                "- A weboldal és a kiszolgáló szoftverei rendszeresen frissülnek.",
                "- Az adatbázisról a tárhelyszolgáltató automatikus mentési rendje szerint rendszeres biztonsági mentés készül.",
                "Adatvédelmi incidens esetén az Adatkezelő indokolatlan késedelem nélkül, lehetőleg 72 órán belül bejelenti azt a NAIH-nak, kivéve, ha az valószínűsíthetően nem jár kockázattal (GDPR 33. cikk). Ha az incidens valószínűsíthetően magas kockázattal jár, az érintetteket is tájékoztatja (34. cikk)."
            ]
        },
        {
            id: "9",
            title: "9. Az Ön jogai",
            paragraphs: [
                "Jog (GDPR) | Mit kérhet?",
                "Hozzáférés (15. cikk) | tájékoztatást arról, kezeljük-e adatait, és azok másolatát",
                "Helyesbítés (16. cikk) | a pontatlan adat javítását, a hiányos kiegészítését",
                "Törlés (17. cikk) | adatai törlését, pl. ha a cél megszűnt; a jogszabály alapján megőrzendő adat nem törölhető",
                "Korlátozás (18. cikk) | meghatározott esetekben azt, hogy az adatot csak tároljuk",
                "Adathordozhatóság (20. cikk) | a 6. cikk (1) b) pontja alapján, automatizáltan kezelt, Ön által megadott adatait géppel olvasható formában, illetve azok továbbítását",
                "Tiltakozás (21. cikk) | a jogos érdeken alapuló adatkezelés megszüntetését a saját helyzetével kapcsolatos okból; ekkor az adatot csak kényszerítő erejű jogos ok vagy jogi igény miatt kezelhetjük tovább",
                "A kérelem benyújtása: e-mailben info@webpajtas.hu vagy postai úton ([SZÉKHELY HAMAROSAN]).",
                "- Az Adatkezelő legkésőbb a beérkezéstől számított egy hónapon belül válaszol. A határidő szükség esetén további két hónappal meghosszabbítható; erről egy hónapon belül tájékoztatást ad (12. cikk (3)).",
                "- Az ügyintézés díjmentes. Egyértelműen megalapozatlan vagy túlzó kérelemnél díj számítható fel, vagy a kérelem megtagadható (12. cikk (5)).",
                "- Ha a kérelmező személyazonossága kétséges, az Adatkezelő további információt kérhet (12. cikk (6)).",
                "- A helyesbítésről, törlésről és korlátozásról az Adatkezelő értesíti azokat a címzetteket, akikkel az adatot közölte (19. cikk).",
                "Az érintett halála után: az elhunytat megillető egyes jogokat (GDPR 15–18. és 21. cikk) a halálát követő öt éven belül az gyakorolhatja, akit az érintett erre meghatalmazott. Meghatalmazás hiányában a közeli hozzátartozó is érvényesíthet egyes jogokat (Infotv. 25. §)."
            ]
        },
        {
            id: "10",
            title: "10. Panasz és jogorvoslat",
            paragraphs: [
                "Kérdésével, panaszával először az Adatkezelőhöz fordulhat, de ez nem feltétele a hatósági vagy a bírósági eljárásnak.",
                "Panasz a felügyeleti hatósághoz (GDPR 77. cikk):",
                "Hatóság | Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)",
                "Székhely | 1055 Budapest, Falk Miksa utca 9–11.",
                "Postacím | 1363 Budapest, Pf. 9.",
                "Telefon | +36 1 391 1400",
                "E-mail | ugyfelszolgalat@naih.hu (a NAIH tájékoztatása szerint e-mailben eljárás nem kezdeményezhető)",
                "Honlap | www.naih.hu",
                "Bírósági jogorvoslat (GDPR 79. cikk, Infotv. 23. §): ha megítélése szerint adatait jogellenesen kezelik, bírósághoz fordulhat. A per – az Ön választása szerint – a lakóhelye vagy tartózkodási helye szerint illetékes törvényszék előtt is megindítható.",
                "Kártérítés és sérelemdíj: ha a jogsértés kárt vagy személyiségi jogsérelmet okozott, kártérítést (GDPR 82. cikk), illetve sérelemdíjat (Ptk. 2:52. §) követelhet."
            ]
        },
        {
            id: "11",
            title: "11. Süti (cookie) tájékoztató",
            paragraphs: [
                "A webpajtas.hu weboldal a működéséhez, valamint – az Ön előzetes hozzájárulása esetén – a látogatottság statisztikai méréséhez sütiket (cookie-kat) és helyi böngészőtárolást (localStorage) használ.",
                "Mik ezek? A süti egy kisméretű szöveges fájl, amelyet a weboldal helyez el az Ön böngészőjében. A localStorage hasonló, de kizárólag az Ön böngészőjében tárolt adat, amely nem továbbítódik automatikusan minden szerverkérésnél.",
                "11.1. Feltétlenül szükséges technikai elemek (hozzájárulás nélkül)",
                "Név | Típus | Cél | Élettartam",
                "Süti-beállítások mentése | böngésző localStorage | a látogató sütikezelési döntésének (elfogadás / elutasítás) megjegyzése, hogy ne jelenjen meg újra minden oldalbetöltésnél | a böngésző gyorsítótárának / helyi tárhelyének törléséig",
                "PHPSESSID | munkamenet-süti (cookie) | kizárólag az adminisztrációs felület megnyitásakor és bejelentkezéskor jön létre a biztonságos működéshez és azonosításhoz; a nyilvános látogatói oldalakon nem használjuk | a munkamenet végéig (a böngésző bezárásáig)",
                "Jogalap: az elektronikus hírközlési és információs társadalommal összefüggő szolgáltatásokra vonatkozó szabályok (Ekertv. 13/A. § (3) bekezdés), illetve az Adatkezelő jogos érdeke a weboldal biztonságos működtetéséhez (GDPR 6. cikk (1) f) pont).",
                "11.2. Statisztikai / analitikai sütik (csak előzetes hozzájárulás után)",
                "Név | Szolgáltató | Cél | Élettartam",
                "_ga | Google Analytics 4 (Google Ireland Limited / Google LLC) | a látogatók megkülönböztetése statisztikai mérés céljából | legfeljebb 2 év (a Google beállításai szerint)",
                "_ga_5YB019Q0KJ (vagy _ga_<azonosító>) | Google Analytics 4 (Google Ireland Limited / Google LLC) | a munkamenet-állapot megőrzése a látogatottsági adatok összesítéséhez | legfeljebb 2 év (a Google beállításai szerint)",
                "Jogalap: az Ön önkéntes, előzetes hozzájárulása (GDPR 6. cikk (1) a) pont). Ezek a sütik és a mérési kódok kizárólag akkor töltődnek be, ha Ön a süti-panelben ezt kifejezetten elfogadja.",
                "Adattovábbítás: a Google Analytics használata során technikai és használati adatok (pl. IP-cím, böngészőadatok, megtekintett oldalak) az Amerikai Egyesült Államokba is továbbításra kerülhetnek. A továbbítás alapja az EU–USA adatvédelmi keretre vonatkozó (EU) 2023/1795 megfelelőségi határozat (GDPR 45. cikk).",
                "Egyéb külső követőkódok: a weboldal nem használ marketing- vagy reklámsütiket, közösségi média pixeleket, illetve külső beágyazott tartalmakat (pl. YouTube, Google Maps). A betűtípusok és ikonok saját tárhelyről töltődnek be.",
                "11.3. Hozzájárulás visszavonása és sütik törlése",
                "- A weboldal láblécében található „Süti beállítások” gombra kattintva bármikor újra megnyithatja a beállítópanelt, és módosíthatja vagy visszavonhatja a döntését.",
                "- Elutasítás vagy visszavonás esetén a további mérés és adatgyűjtés azonnal leáll, és nem történik adatátvitel a Google szerverei felé.",
                "- A már korábban elmentett sütiket és a helyi tárhely adatait a saját böngészője beállításaiban (Adatvédelem és biztonság / Böngészési adatok törlése) bármikor törölheti. A feltétlenül szükséges elemek letiltása az adminisztrációs felület működését korlátozhatja."
            ]
        },
        {
            id: "12",
            title: "12. A tájékoztató módosítása",
            paragraphs: [
                "Az Adatkezelő a tájékoztatót a működés vagy a jogszabályok változásakor módosítja. A hatályos változat a webpajtas.hu oldalon érhető el.",
                "Hatályos: 2026.12.28"
            ]
        }
    ];

    return (
        <main className="privacyPage">
            <div className="privacyPage-container">

                <Link to="/" className="privacyPage-backLink">
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>
                    Vissza a főoldalra
                </Link>

                <header className="privacyPage-header">
                    <span className="privacyPage-eyebrow">
                        WEBPAJTÁS
                    </span>

                    <h1>Adatkezelési tájékoztató</h1>

                    <p>
                        Ezen az oldalon találod a weboldal használatával,
                        valamint az ajánlatkéréssel kapcsolatos adatkezelési
                        tudnivalókat.
                    </p>

                    <div className="privacyPage-updateDate">
                        <i className="bi bi-calendar3" aria-hidden="true"></i>
                        <span>Utoljára frissítve: 2026.12.28</span>
                    </div>
                </header>

                <nav
                    className="privacyPage-toc"
                    aria-label="Az adatkezelési tájékoztató tartalomjegyzéke"
                >
                    <h2>Tartalomjegyzék</h2>

                    <ol>
                        {privacySections.map((section) => (
                            <li key={section.id}>
                                <a href={`#${section.id}`}>
                                    {section.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <article className="privacyPage-content">
                    {privacySections.map((section) => (
                        <section
                            key={section.id}
                            id={section.id}
                            className="privacyPage-section"
                        >
                            <h2>{section.title}</h2>

                            {section.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </section>
                    ))}
                </article>

                <footer className="privacyPage-footer">
                    <p>
                        Kérdésed van? Vedd fel velem a kapcsolatot.
                    </p>

                    <Link to="/#ajanlatkeres" className="privacyPage-contactLink">
                        Kapcsolat
                        <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </Link>

                    <Link to="/" className="privacyPage-homeLink">
                        Vissza a főoldalra
                    </Link>
                </footer>

            </div>
        </main>
    )
}
