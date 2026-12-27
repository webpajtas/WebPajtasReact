import React, { useState } from 'react'
import "./OfferMailModal.css";
import { BriefcaseBusiness, Mail, Phone, User } from 'lucide-react';

export default function OfferMailModal({ emailModalData, setShowEmailModal, addToast }) {
    const [price, setPrice] = useState("");
    const [time, setTime] = useState("");
    const [subject, setSubject] = useState("Weboldalkészitési ajánlat - " + emailModalData.offerRequest.businessName);
    const [body, setBody] = useState("");


    const handleSendEmail = () => {
        if (
            !String(price ?? "").trim() ||
            !time.trim() ||
            !subject.trim() ||
            !body.trim()
        ) {
            addToast("error", "Kérlek, tölts ki minden mezőt!");
            return;
        }

        fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/sendEmail/sendOffer.php`, {
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            method: "POST",
            body: JSON.stringify({
                offerRequestId: emailModalData.offerRequest.id,
                price: price,
                time: time,
                subject: subject,
                body: body
            })
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    addToast("success", "Sikeres email küldés!");
                    setShowEmailModal(false);
                    setPrice(""); setBody(""); setSubject(""); setTime("");
                    return;
                }
                else {
                    addToast("error", "Sikertelen ajánlatküldés.:" + data.error)
                }

            })
            .catch((error) => addToast("error", "Sikertelen adatlekérés!" + error))

    }





    return (
        <div className='adminPage-offerRequests-modalEmail'>

            <div className='adminPage-offerRequests-modalEmail-header'>

                <div>
                    <h3>Ajánlat elküldése</h3>
                    <p>Küldj el egy ajánlatot az ügyfélnek.</p>
                </div>

                <button onClick={() => setShowEmailModal(false)}>X</button>
            </div>

            {/* ---- Felső adatok rész ---- */}
            <div className='adminPage-offerRequests-modalEmail-container'>
                <h3>Ügyfél adatai</h3>
                <div className='adminPage-offerRequests-modalEmail-datas'>

                    <div className='adminPage-offerRequests-modalEmail-datas-card'>

                        <i><User size={25} strokeWidth={1.8} /></i>
                        <div>
                            <p>Név</p>
                            <h4>{emailModalData.offerRequest.fullName}</h4>
                        </div>

                    </div>
                    <div className='adminPage-offerRequests-modalEmail-datas-card'>

                        <i><Mail size={25} strokeWidth={1.8} /></i>
                        <div>
                            <p>Email</p>
                            <h4>{emailModalData.offerRequest.email}</h4>
                        </div>

                    </div>
                    <div className='adminPage-offerRequests-modalEmail-datas-card'>

                        <i><Phone size={25} strokeWidth={1.8} /></i>
                        <div>
                            <p>Telefonszám</p>
                            <h4>{emailModalData.offerRequest.phone}</h4>
                        </div>

                    </div>
                    <div className='adminPage-offerRequests-modalEmail-datas-card'>

                        <i><BriefcaseBusiness size={25} strokeWidth={1.8} /></i>
                        <div>
                            <p>Vállalkozás tevékenysége</p>
                            <h4>{emailModalData.offerRequest.businessActivity}</h4>
                        </div>

                    </div>

                </div>
            </div>

            <div className='adminPage-offerRequests-modalEmail-container'>
                <h3>Kitöltendő adatok</h3>
                <div className='adminPage-offerRequests-modalEmail-toFill'>

                    <label htmlFor="price">Ajánlat ár</label>
                    <input type="text" name="price" id="price" placeholder='Ide jöhet az ajánlat ára...' value={price} onChange={(e) => setPrice(e.target.value)} />

                    <label htmlFor="time">Várható elkészitési idő</label>
                    <input type="text" name="time" id="time" placeholder='Ide jöhet, hogy mennyi időbe fog telni az elkészitése...' value={time} onChange={(e) => setTime(e.target.value)} />

                    <label htmlFor="subject">E-mail tárgya</label>
                    <input type="text" name="subject" id="subject" placeholder='ide jöhet az e-mail tárgya...' value={subject} onChange={(e) => setSubject(e.target.value)} />


                </div>
            </div>


            <div className='adminPage-offerRequests-modalEmail-container'>
                <h3>Email tartalmi része</h3>
                <div className='adminPage-offerRequests-modalEmail-body'>

                    <label htmlFor="emailBody">Az email tartalma:</label>
                    <textarea rows={12} name="emailBody" id="emailBody" placeholder='Ide jöhet az email tartalma...' value={body} onChange={(e) => setBody(e.target.value)}></textarea>

                </div>
            </div>

            <div className='adminPage-offerRequests-modalEmail-footer'>
                <button onClick={handleSendEmail}>EMAIL ELKÜLDÉSE</button>
            </div>


        </div>
    )
}
