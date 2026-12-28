import React, { useEffect, useState } from 'react'
import "../css/cookieSettings.css";

export default function CookieSettings({
    analytics,
    marketing,
    onSave,
    onReject,
    onAccept,
    onBack
}) {
    const [analyticsDraft, setAnalyticsDraft] = useState(analytics);
    const [marketingDraft, setMarketingDraft] = useState(marketing);

    useEffect(() => {
        setAnalyticsDraft(analytics);
        setMarketingDraft(marketing);

    }, [analytics, marketing])

    const saveSettings = () => {
        onSave({
            analytics: analyticsDraft,
            marketing: marketingDraft
        })
    }

    return (
        <div className='cookieSettings'>
            <div className='cookieSettings-container'>
                <div className='cookieSettings-texts'>
                    <h3>Süti-beállítások</h3>
                    <p>Itt szabályozhatod, hogy milyen sütik használatát engedélyezed. Az analitikai sütik a látogatottság mérésére, a marketing sütik pedig a hirdetések megjelenítésére és mérésére szolgálnak. Részletek a süti tájékoztatóban.</p>
                </div>

                <div className='cookieSettings-settings'>
                    <div className='cookieSettings-setting'>
                        <div className={`cookieToggle`}>
                            <input
                                type="checkbox"
                                checked={true}
                                disabled
                            />
                            <span className='cookieToggle-slider'></span>
                        </div>

                        <p>Szükségesek</p>

                    </div>
                    <div className='cookieSettings-setting'>
                        <div className={`cookieToggle`}>
                            <input
                                type="checkbox"
                                checked={analyticsDraft}
                                onChange={() => setAnalyticsDraft(!analyticsDraft)}
                            />
                            <span className='cookieToggle-slider'></span>
                        </div>
                        <p>Analitika</p>
                    </div>
                    {/* ---------------------------- ÁTÁLLITANI HA LESZ MARKETING SÜTI -------------------------- */}
                    {/* <div className='cookieSettings-setting'>
                        <div className={`cookieToggle`}>
                            <input
                                type="checkbox"
                                checked={marketingDraft}
                                onChange={() => setMarketingDraft(!marketingDraft)}
                            />
                            <span className='cookieToggle-slider'></span>
                        </div>

                        <p>Marketing</p>
                    </div> */}
                </div>

                <div className='cookieSettings-buttons'>
                    <button onClick={onReject}>Elutasitás</button>
                    <button onClick={saveSettings}>Beállitások mentése</button>
                    <button onClick={onAccept}>Elfogadás</button>
                </div>


            </div>
        </div>
    )
}
