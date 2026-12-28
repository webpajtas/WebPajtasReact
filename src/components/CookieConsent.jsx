import React, { useEffect, useRef, useState } from 'react'
import ReactGA from "react-ga4";
import "../css/cookieConsent.css";
import CookieSettings from './CookieSettings';

export default function CookieConsent({ showSettings, setShowSettings }) {
    const [consent, setConsent] = useState(undefined);

    const GA_ID = "G-5YB019Q0KJ";
    const previousAnalyticsConsent = useRef(false);

    const COOKIE_STORAGE_KEY = "cookieConsent";

    // Meglévő hozzájárulások beolvasása
    useEffect(() => {
        const savedCookie = localStorage.getItem(COOKIE_STORAGE_KEY)

        if (savedCookie) {
            const parsedCookie = JSON.parse(savedCookie);
            setConsent(parsedCookie);
        } else {
            setConsent(null);
        }
    }, [])


    // ----- Analytics bekötése -----
    useEffect(() => {

        // Megvárjuk a korábbi hozzájárulás beolvasását.
        if (consent === undefined) return;

        const analyticsAllowed = consent?.analytics === true;
        const disableKey = `ga-disable-${GA_ID}`;

        const deniedConsent = {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        };

        const grantedConsent = {
            ...deniedConsent,
            analytics_storage: "granted"
        };

        // Analitika elutasítása vagy visszavonása
        if (!analyticsAllowed) {

            if (ReactGA.isInitialized) {
                ReactGA.gtag("consent", "update", deniedConsent);
            }

            window[disableKey] = true;

            previousAnalyticsConsent.current = false;

            return;
        }

        // Ha engedélyezte az analitikát.
        window[disableKey] = false;


        // Első inicializálás
        if (!ReactGA.isInitialized) {

            ReactGA.gtag("consent", "default", deniedConsent);
            ReactGA.gtag("consent", "update", grantedConsent);

            ReactGA.initialize(GA_ID);

        }

        // Korábban már inicializáltuk, de most újra engedélyezték
        else if (!previousAnalyticsConsent.current) {

            ReactGA.gtag("consent", "update", grantedConsent);

            ReactGA.send({
                hitType: "pageview",
                page: window.location.pathname + window.location.search,
                title: document.title
            });

        }

        previousAnalyticsConsent.current = true;

    }, [consent]);



    const saveConsent = (newConsent) => {
        localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(newConsent))
        setConsent(newConsent);
        setShowSettings(false);
    }

    const rejectAll = () => {
        saveConsent({
            necessary: true,
            analytics: false,
            marketing: false,
            decidedAt: new Date().toISOString()
        })
    }

    const acceptAll = () => {
        saveConsent({
            necessary: true,
            analytics: true,
            // --- EZT ÁTÁLLITANI HA LESZ MARKETING ---
            marketing: false,
            decidedAt: new Date().toISOString()
        })
    }

    const handleSaveSettings = (newSettings) => {
        saveConsent({
            necessary: true,
            analytics: newSettings.analytics,
            marketing: false,
            decidedAt: new Date().toISOString()
        })
    }

    if (consent === undefined) {
        return null;
    }

    if (showSettings) {
        return (
            <CookieSettings
                analytics={consent?.analytics ?? false}
                marketing={consent?.marketing ?? false}
                onSave={handleSaveSettings}
                onReject={rejectAll}
                onAccept={acceptAll}
                onBack={() => setShowSettings(false)}
            />
        )

    }

    if (consent) {
        return null;
    }


    return (
        <div className='cookieConsent'>

            <div className='cookieConsent-container'>
                <div className='cookieConsentText'>
                    <p>Weboldalunk sütiket használ a megfelelő működéshez. Hozzájárulásoddal analitikai sütiket is alkalmazunk a látogatottság mérésére.</p>
                </div>

                <div className='cookieConsentButtons'>
                    <button onClick={() => setShowSettings(true)}>Beállitások</button>
                    <button onClick={rejectAll}>Elutasitás</button>
                    <button onClick={acceptAll}>Elfogadom</button>
                </div>
            </div>

        </div>
    )
}
