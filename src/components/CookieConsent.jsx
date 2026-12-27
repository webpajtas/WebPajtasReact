import React, { useEffect, useState } from 'react'
import "../css/cookieConsent.css";
import CookieSettings from './CookieSettings';

export default function CookieConsent({ showSettings, setShowSettings }) {
    const [consent, setConsent] = useState(undefined);

    const COOKIE_STORAGE_KEY = "cookieConsent";

    useEffect(() => {
        const savedCookie = localStorage.getItem(COOKIE_STORAGE_KEY)

        if (savedCookie) {
            const parsedCookie = JSON.parse(savedCookie);
            setConsent(parsedCookie);
        } else {
            setConsent(null);
        }
    }, [])


    const saveConsent = (newConsent) => {
        localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(newConsent))
        setConsent(newConsent);
        setShowSettings(false);
    }

    const rejectAll = () => {
        saveConsent({
            necessary: true,
            analytics: false,
            marketing: false
        })
    }

    const acceptAll = () => {
        saveConsent({
            necessary: true,
            analytics: true,
            marketing: true
        })
    }

    const handleSaveSettings = (newSettings) => {
        saveConsent({
            necessary: true,
            analytics: newSettings.analytics,
            marketing: newSettings.marketing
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
