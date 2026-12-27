import React from 'react';
import "../css/toastBox.css";

export default function ToastBox({ toasts, removeToast }) {

    return (
        <div className='toastBox'>
            {toasts.map(t => (

                <div className="toastBox-container" key={t.id}>
                    <div className={`toastBox-icon toastBox-icon-${t.type}`}>
                        <i className={
                            t.type === "success" ? "bi bi-check-lg" :
                                t.type === "warning" ? "bi bi-exclamation-lg" :
                                    t.type === "error" ? "bi bi-x-circle" :
                                        t.type === "info" ? "bi bi-info-circle" :
                                            ""}>
                        </i>
                    </div>
                    <div className='toastBox-texts'>
                        <h3>{t.type === "success" ? "Sikeres" : ""}{t.type === "warning" ? "Figyelmeztetés" : ""}{t.type === "error" ? "Hiba történt" : ""}{t.type === "info" ? "Információ" : ""}</h3>
                        <p>{t.text}</p>
                    </div>
                    <button className='toastBox-closeBtn' onClick={() => removeToast(t.id)}>
                        <i className="bi bi-x-lg"></i>
                    </button>

                </div>

            ))}
        </div>

    )
}
