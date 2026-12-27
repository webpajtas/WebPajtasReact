import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "../LandingPageComponentsCss/OfferRequestSection.css";
import { FileText, Mail, Phone } from 'lucide-react';

export default function OfferRequestSection({ addToast }) {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [fullName, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [contactMode, setContactMode] = useState("");
    const [enterpriseName, setEnterpriseName] = useState("");
    const [enterpriseActivity, setEnterpriseActivity] = useState("");
    const [packageIntrested, setPackageIntrested] = useState("");
    const [maintenanceIntrested, setMaintenanceIntrested] = useState("");
    const [websiteGoal, setWebsiteGoal] = useState([]);
    const [websiteExtra, setWebsiteExtra] = useState([]);
    const [optionalMessage, setOptionalMessage] = useState("");

    const goalOptions = [
        {
            value: "Ügyfélszerzés",
            label: "Ügyfélszerzés"
        },
        {
            value: "Bemutatkozó oldal",
            label: "Bemutatkozó oldal"
        },
        {
            value: "Időpontfoglalás",
            label: "Időpontfoglalás"
        }
    ]
    const extraOptions = [
        {
            value: "Időpontfoglalási rendszer",
            label: "Időpontfoglalási rendszer"
        },
        {
            value: "Google Cégprofil beállitás",
            label: "Google Cégprofil beállitás"
        }
    ]

    // ---------- Ajánlatkérés POST -------
    const submitOfferRequest = (e) => {
        e.preventDefault();

        if (!fullName || !email || !phone || !enterpriseName || !enterpriseActivity || !contactMode || !packageIntrested) {
            addToast("error", "Kérlek töltsd ki a kötelező mezőket!");
            return;
        }

        setLoading(true);

        fetch(`${process.env.REACT_APP_API_BASE_URL}/offerRequest/postOfferRequest.php`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fullName, email, phone, contactMode, enterpriseName, enterpriseActivity, packageIntrested, maintenanceIntrested, websiteGoal, websiteExtra, optionalMessage })
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    addToast("success", "Sikeres ajánlatkérés!")

                    setFullname(""); setEmail(""); setPhone(""); setOptionalMessage("");
                    setContactMode(""); setEnterpriseName(""); setEnterpriseActivity("");
                    setPackageIntrested(""); setMaintenanceIntrested(""); setWebsiteGoal([]); setWebsiteExtra([]);

                    navigate("/sikeres-ajanlatkeres");
                }
                else {
                    addToast("error", "Sikertelen ajánlatkérés!")
                }
            })
            .catch(() => addToast("error", "Sikertelen ajánlatkérés."))
            .finally(() => setLoading(false));
    }



    // ----------------------- Checkbox kezelő ----------------------
    const handleCheckboxChange = (value, setState) => {
        setState((prev) => {
            if (prev.includes(value)) {
                return prev.filter((item) => item !== value);
            }
            return [...prev, value];
        })
    }



    // ------------------------------- Animáció ---------------------------------
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('showOfferRequest');
                }
            })
        })
        const hiddenElements = document.querySelectorAll('.hiddenOfferRequest');
        hiddenElements.forEach((el) => observer.observe(el));
    }, [])

    return (
        <section className='landingPage-offerRequest' id='ajanlatkeres'>
            <div className='landingPage-offerRequest-contacts hiddenOfferRequest'>

                <div className='landingPage-offerRequest-contactsTitle'>
                    <h2>KAPCSOLAT</h2>
                    <h3>Valósítsuk meg vállalkozásod weboldalát!</h3>
                    <p>Mesélj az elképzeléseidről, és nézzük meg, milyen weboldal illene leginkább vállalkozásodhoz. Küldd el ajánlatkérésed az űrlapon keresztül, vagy vedd fel velem a kapcsolatot emailben vagy telefonon!</p>
                </div>


                <div className='landingPage-offerRequest-contacts-container'>

                    <div className='landingPage-offerRequest-contacts-allItem'>

                        <i><Mail size={25} strokeWidth={1.8} /></i>

                        <div className='landingPage-offerRequest-contacts-allItemText'>
                            <h3>Email</h3>
                            <a href="mailto:info@webpajtas.hu">info@webpajtas.hu</a>
                        </div>

                    </div>

                    <div className='landingPage-offerRequest-contacts-allItem'>

                        <i><Phone size={25} strokeWidth={1.8} /></i>

                        <div className='landingPage-offerRequest-contacts-allItemText'>
                            <h3>Telefon</h3>
                            <a href="tel:+36309546701">+36 30 954 6701</a>
                        </div>

                    </div>

                    <div className='landingPage-offerRequest-contacts-allItem'>

                        <i><FileText size={25} strokeWidth={1.8} /></i>

                        <div className='landingPage-offerRequest-contacts-allItemText'>
                            <h3>Ajánlatkérés</h3>
                            <p>Töltsd ki az űrlapot, és mondd meg milyen weboldalt szeretnél.</p>
                        </div>

                    </div>



                </div>

            </div>


            {/* ----- Ajánlatkérési űrlap ----- */}
            <div className='landingPage-offerRequest-offerForm hiddenOfferRequest'>

                <div className='landingPage-offerRequest-header'>
                    <h2>Kérj ingyenes ajánlatot akár <b>3 perc</b> alatt!</h2>
                    <p>Add meg az alapvető információkat, hogy jobban megismerhessem vállalkozásod és elképzeléseid.</p>
                </div>


                <form className='landingPage-offerRequest-form' onSubmit={submitOfferRequest}>

                    {/* ------------------------- Form alap adatok ------------------------- */}
                    <div className='landingPage-offerRequest-formDatas'>

                        {/* ---------------- 1 rész -------------------------- */}

                        {/* ---- Név ---- */}
                        <div className='landingPage-offerRequest-formItem'>
                            <label htmlFor='fullName'>Teljes név *</label>
                            <input
                                autoComplete='name'
                                id='fullName'
                                type="text"
                                required
                                placeholder='pl. Kovács János'
                                value={fullName}
                                onChange={(e) => setFullname(e.target.value)}
                            />
                        </div>

                        {/* ---- Email cim ---- */}
                        <div className='landingPage-offerRequest-formItem'>
                            <label htmlFor='email'>Email cím *</label>
                            <input
                                id='email'
                                type='email'
                                required
                                placeholder='pl. kovacsjanos@pelda.hu'
                                value={email}
                                autoComplete='email'
                                pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
                                title='Kérlek érvényes email cimet adj meg!'
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* ---- Telefonszám ---- */}
                        <div className='landingPage-offerRequest-formItem'>
                            <label htmlFor='phone'>Telefonszám *</label>
                            <input
                                id='phone'
                                autoComplete='tel'
                                type="tel"
                                required
                                placeholder='pl. 06301234567'
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>

                        {/* ---- Hogyan vegyük fel önnel a kapcsolatot? ---- */}
                        <div className='landingPage-offerRequest-formItem-select'>
                            <label htmlFor="howToContact">Hogyan vegyük fel Önnel a kapcsolatot? *</label>
                            <select name="howToContact" id="howToContact" value={contactMode} onChange={(e) => setContactMode(e.target.value)}>
                                <option value="">Kérlek válassz egy lehetőséget...</option>
                                <option value="email">Email-ben</option>
                                <option value="phone">Telefonon</option>
                            </select>
                        </div>


                        {/* ---------------- 2 rész -------------------------- */}

                        {/* ---- Cégnév ---- */}
                        <div className='landingPage-offerRequest-formItem'>
                            <label htmlFor='enterpriseName'>Vállalkozás neve *</label>
                            <input
                                id='enterpriseName'
                                type="text"
                                required
                                placeholder='pl. Kovács Pékség'
                                value={enterpriseName}
                                onChange={(e) => setEnterpriseName(e.target.value)}
                            />
                        </div>

                        {/* ---- Vállalkozás tevékenysége ---- */}
                        <div className='landingPage-offerRequest-formItem'>
                            <label htmlFor='enterpriseActivity'>Vállalkozás tevékenysége *</label>
                            <input
                                id='enterpriseActivity'
                                type="text"
                                required
                                placeholder='pl. Pékség'
                                value={enterpriseActivity}
                                onChange={(e) => setEnterpriseActivity(e.target.value)}
                            />
                        </div>

                        {/* ---------------- 3 rész -------------------------- */}

                        {/* ---- Melyik csomag iránt érdeklődik? ---- */}
                        <div className='landingPage-offerRequest-formItem-select'>
                            <label htmlFor="intrestedIn">Melyik csomag iránt érdeklődik? *</label>
                            <select name="intrestedIn" id="intrestedIn" value={packageIntrested} onChange={(e) => setPackageIntrested(e.target.value)}>
                                <option value="">Kérlek válassz egy csomagot...</option>
                                <option value="basic">Alap csomag</option>
                                <option value="medium">Közepes csomag</option>
                                <option value="high">Prémium csomag</option>
                                <option value="custom">Egyedi</option>
                                <option value="undecided">Még nem döntöttem el</option>
                            </select>
                        </div>

                        {/* ---- Melyik karbantartási csomag iránt érdeklődik? ---- */}
                        <div className='landingPage-offerRequest-formItem-select'>
                            <label htmlFor="maintenanceIntrestedIn">Melyik karbantartási csomag iránt érdeklődik? *</label>
                            <select name="maintenanceIntrestedIn" id="maintenanceIntrestedIn" value={maintenanceIntrested} onChange={(e) => setMaintenanceIntrested(e.target.value)}>
                                <option value="">Kérlek válassz egy csomagot...</option>
                                <option value="basic">Alap karbantartás</option>
                                <option value="medium">Közepes karbantartás</option>
                                <option value="high">Prémium karbantartás</option>
                                <option value="undecided">Még nem döntöttem el</option>
                                <option value="notIntrested">Nem kérek karbantartást</option>
                            </select>
                        </div>

                        {/* ---- Weboldal célja? ---- */}
                        <div className='landingPage-offerRequest-formItem-selectCheckbox'>
                            <label htmlFor="websiteGoal">Mi lenne a weboldalad legfőbb célja? *</label>
                            {goalOptions.map((opt, key) => (
                                <input
                                    key={key}
                                    type="checkbox"
                                    id={`websiteGoals-${key}`}
                                    name={opt.value}
                                    value={opt.label}
                                    checked={websiteGoal.includes(opt.value)}
                                    onChange={(e) => handleCheckboxChange(e.target.value, setWebsiteGoal)}
                                />
                            ))}
                        </div>

                        {/* ---- Weboldal extra szolgáltatásai? ---- */}
                        <div className='landingPage-offerRequest-formItem-selectCheckbox'>
                            <label htmlFor="websiteExtras">Szüksége van extra szolgáltatásokra?</label>

                            {extraOptions.map((opt, key) => (
                                <input
                                    key={key}
                                    type="checkbox"
                                    id={`websiteExtras-${key}`}
                                    name={opt.value}
                                    value={opt.label}
                                    checked={websiteExtra.includes(opt.value)}
                                    onChange={(e) => handleCheckboxChange(e.target.value, setWebsiteExtra)}
                                />
                            ))}
                        </div>


                    </div>

                    {/* ------------------------- Form Extra üzenet ------------------------- */}
                    <div className='landingPage-offerRequest-fullWidthItem'>
                        {/* ---- Extra üzenet ---- */}
                        <label htmlFor='optionalMessage'>További elképzelések, kérdések (Opcionális)</label>
                        <textarea id='optionalMessage'
                            rows={6}
                            placeholder='Van konkrét elképzelésed, szükséged van egy különleges funkcióra, vagy olyan információ amit fontosnak tartasz? Írd le itt!'
                            value={optionalMessage}
                            onChange={(e) => setOptionalMessage(e.target.value)} >
                        </textarea>
                    </div>

                    <p className='offerRequest-privacyPolicy'>Az ajánlatkérés elküldésével tudomásul veszed, hogy a megadott személyes adataidat az ajánlatkérés feldolgozása és a kapcsolatfelvétel céljából kezelem. Részletek az <a href="/adatkezelesi-tajekoztato">Adatkezelési tájékoztatóban</a>.</p>

                    <div className='landingPage-offerRequest-formButton'>
                        <button type='submit' disabled={loading}>{loading ? "Küldés..." : "Ajánlatkérés elküldése"}</button>
                    </div>

                </form>

            </div>




        </section>
    )
}
