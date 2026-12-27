import React, { useEffect, useState } from 'react'
import "../adminPageCss/OfferRequests.css";
import OfferMailModal from '../../components/adminPage/OfferMailModal';
import { BriefcaseBusiness, Building, CheckCircle, Clock, Eye, Layers, Mail, Phone, Sparkles, Target, User } from 'lucide-react';

export default function OfferRequests({ addToast }) {
  const [showModal, setShowModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const [modalData, setModalData] = useState(null);
  const [emailModalData, setEmailModalData] = useState(null);

  const [buttonFilter, setButtonFilter] = useState("all");
  const [topSummaryStats, setTopSummaryStats] = useState([]);
  const [offerRequests, setOfferRequests] = useState([]);

  const [searchBar, setSearchBar] = useState("");


  // --- Gombok tömbje ---
  const statuses = [
    {
      label: "Új",
      value: "new"
    },
    {
      label: "Kapcsolat felvéve",
      value: "contacted"
    },
    {
      label: "Munka folyamatban",
      value: "working"
    },
    {
      label: "Lezárt",
      value: "closed"
    },
    {
      label: "Elutasitva",
      value: "rejected"
    }
  ]

  // ADATOK LEKÉRÉSE
  useEffect(() => {
    console.log(buttonFilter)
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/offerRequests/getOfferRequests.php?filterId=${buttonFilter}&searchText=${searchBar}`, {
      credentials: "include"
    })
      .then((response) => response.json())
      .then((data) => {
        setTopSummaryStats(data.topSummaryStats);
        setOfferRequests(data.offerRequests);
      })
  }, [buttonFilter, searchBar])

  // Modal megnyitása
  const handleOpenModal = (offer) => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/offerRequests/getOfferRequestById.php?offerRequestId=${offer.id}`, {
      credentials: "include"
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        setModalData(data)
        setShowModal(true);
      })
      .catch((error) => console.log("Sikertelen adatlekérés!" + error))

  }

  // EMAIL Modal megnyitása
  const handleOpenEmailModal = (offer) => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/offerRequests/getOfferRequestById.php?offerRequestId=${offer.id}`, {
      credentials: "include"
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        setEmailModalData(data)
        setShowEmailModal(true);
      })
      .catch((error) => console.log("Sikertelen adatlekérés!" + error))

  }

  // Státusz módositása
  const handleUpdateStatus = (id, newStatus) => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/offerRequests/updateStatus.php`, {
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      method: "POST",
      body: JSON.stringify({
        offerRequestId: id,
        newStatus: newStatus
      })
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          addToast("success", "Sikeres státusz módositás!")

          // Adatok újra lekérése hogy frissüljön
          setModalData((prev) => ({
            ...prev,
            offerRequest: { ...prev.offerRequest, status: newStatus },
          }))

        }
      })
      .catch((error) => addToast("error", "Sikertelen státusz módositás!" + error))
  }


  return (
    <>
      <div className='adminPage-offerRequests'>

        <div className='adminPage-offerRequests-titles'>
          <h3>Ajánlatkérések</h3>
          <p>Beérkezett ajánlatkérések kezelése és nyomon követése.</p>
        </div>

        <div className='adminPage-offerRequests-summary'>
          <div className='adminPage-offerRequests-summary-card'>
            <i><Layers color='rgb(20, 213, 227)' size={42} strokeWidth={1.8} /></i>
            <div>
              <p>Összes ajánlatkérés</p>
              <h3>{topSummaryStats.allOfferRequests}</h3>
            </div>
          </div>

          <div className='adminPage-offerRequests-summary-card'>
            <i><Sparkles color='rgb(12, 166, 12)' size={42} strokeWidth={1.8} /></i>
            <div>
              <p>Új, megválaszolatlan</p>
              <h3>{topSummaryStats.newOfferRequests}</h3>
            </div>
          </div>

          <div className='adminPage-offerRequests-summary-card'>
            <i><Clock color='yellow' size={42} strokeWidth={1.8} /></i>
            <div>
              <p>Folyamatban</p>
              <h3>{topSummaryStats.workingOfferRequests}</h3>
            </div>
          </div>

          <div className='adminPage-offerRequests-summary-card'>
            <i><CheckCircle color='rgb(199, 43, 15)' size={42} strokeWidth={1.8} /></i>
            <div>
              <p>Lezárt</p>
              <h3>{topSummaryStats.closedOfferRequests}</h3>
            </div>
          </div>

        </div>

        <div className='adminPage-offerRequest-main'>
          <div className='adminPage-offerRequest-main-topBar'>

            <div className='adminPage-offerRequest-main-topBar-buttons'>
              <button className={`${buttonFilter === "all" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("all")} >Összes</button>
              <button className={`${buttonFilter === "new" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("new")}>Új</button>
              <button className={`${buttonFilter === "contacted" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("contacted")}>Kapcsolat felvéve</button>
              <button className={`${buttonFilter === "working" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("working")}>Munka folyamatban</button>
              <button className={`${buttonFilter === "closed" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("closed")}>Lezárt</button>
              <button className={`${buttonFilter === "rejected" ? "buttonFilter-active" : ""}`} onClick={() => setButtonFilter("rejected")}>Elutasitva</button>
            </div>

            <div className='adminPage-offerRequest-main-topBar-filters'>
              <input type="text" value={searchBar} onChange={(e) => setSearchBar(e.target.value)} />
            </div>

          </div>

          <div className='adminPage-offerRequests-main-table'>
            <table>
              <thead>
                <tr>
                  <th>Ügyfél neve</th>
                  <th>Vállalkozás tevékenysége</th>
                  <th>Beérkezés időpotja</th>
                  <th>Státusz</th>
                  <th>Műveletek</th>
                </tr>
              </thead>
              <tbody>
                {offerRequests.map((offer) => (
                  <tr key={offer.id}>
                    <td>{offer.fullName}</td>
                    <td>{offer.businessActivity}</td>
                    <td>{offer.createdAt}</td>
                    <td>{offer.status}</td>
                    <td>
                      <button onClick={() => handleOpenModal(offer)}><i><Eye size={25} strokeWidth={1.8} /></i></button>
                      <button onClick={() => handleOpenEmailModal(offer)}><i><Mail size={25} strokeWidth={1.8} /></i></button>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>
          </div>

        </div>

      </div>


      {/* --------- Modal szerkesztő ablak ------------ */}
      {showModal && modalData && (
        <div className='adminPage-offerRequests-modal'>

          {/* --------- HEADER -------- */}
          <div className='adminPage-offerRequests-modal-header'>
            <div className='adminPage-offerRequests-modal-header-left'>
              <h3><User color='cyan' size={20} strokeWidth={1.8} /> {modalData.offerRequest.fullName}</h3>
              <p><Building color='cyan' size={20} strokeWidth={1.8} /> {modalData.offerRequest.businessName}</p>
            </div>
            <div className='adminPage-offerRequests-modal-header-right'>
              <p>
                {modalData.offerRequest.status === "new" ? "Új" : ""}
                {modalData.offerRequest.status === "contacted" ? "Kapcsolat felvéve" : ""}
                {modalData.offerRequest.status === "working" ? "Munka folyamatban" : ""}
                {modalData.offerRequest.status === "closed" ? "Lezárt" : ""}
                {modalData.offerRequest.status === "rejected" ? "Elutasitott" : ""}
              </p>
              <button onClick={() => setShowModal(false)}>X</button>
            </div>
          </div>

          {/* --------- ELÉRHETŐSÉGEK -------- */}
          <div className='adminPage-offerRequest-modal-titleContainer'>
            <h3>ELÉRHETŐSÉGEK</h3>
            <div className='adminPage-offerRequests-modal-contacts'>

              <div className='adminPage-offerRequests-modal-contacts-card'>
                <i><Mail size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>E-mail</h4>
                  <p>{modalData.offerRequest.email}</p>
                </div>
              </div>
              <div className='adminPage-offerRequests-modal-contacts-card'>
                <i><Phone size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>Telefon</h4>
                  <p>{modalData.offerRequest.phone}</p>
                </div>
              </div>

            </div>
          </div>



          {/* --------- BUSINESS -------- */}
          <div className='adminPage-offerRequest-modal-titleContainer'>
            <h3>VÁLLALKOZÁS</h3>
            <div className='adminPage-offerRequests-modal-business'>

              <div className='adminPage-offerRequests-modal-business-card'>
                <i><Building size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>Vállalkozás neve</h4>
                  <p>{modalData.offerRequest.businessName}</p>
                </div>
              </div>
              <div className='adminPage-offerRequests-modal-business-card'>
                <i><BriefcaseBusiness size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>Tevékenység</h4>
                  <p>{modalData.offerRequest.businessActivity}</p>
                </div>
              </div>
              <div className='adminPage-offerRequests-modal-business-card'>
                <i><Target size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>Érdeklődés weboldal</h4>
                  <p>
                    {modalData.offerRequest.packageIntrest === "high" ? "Nagy csomag" : ""}
                    {modalData.offerRequest.packageIntrest === "medium" ? "Közepes csomag" : ""}
                    {modalData.offerRequest.packageIntrest === "basic" ? "Alap csomag" : ""}
                    {modalData.offerRequest.packageIntrest === "custom" ? "Egyedi csomag" : ""}
                    {modalData.offerRequest.packageIntrest === "undecided" ? "Még nem döntöttem el" : ""}
                  </p>
                </div>
              </div>
              <div className='adminPage-offerRequests-modal-business-card'>
                <i><Target size={22} strokeWidth={1.8} /></i>
                <div>
                  <h4>Érdeklődés karbantartás</h4>
                  <p>
                    {modalData.offerRequest.maintenanceIntrest === "high" ? "Nagy csomag" : ""}
                    {modalData.offerRequest.maintenanceIntrest === "medium" ? "Közepes csomag" : ""}
                    {modalData.offerRequest.maintenanceIntrest === "basic" ? "Alap csomag" : ""}
                    {modalData.offerRequest.maintenanceIntrest === "custom" ? "Egyedi csomag" : ""}
                    {modalData.offerRequest.maintenanceIntrest === "undecided" ? "Még nem döntöttem el" : ""}
                    {modalData.offerRequest.maintenanceIntrest === "notIntrested" ? "Nem kéri" : ""}
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* --------- GOALS ÉS EXTRAS -------- */}
          <div className='adminPage-offerRequests-modal-goalsExtras'>

            <div className='adminPage-offerRequest-modal-titleContainer'>
              <h3>EXTRÁK</h3>
              <div className='adminPage-offerRequests-modal-goalsExtras-extras'>

                {modalData.offerRequestExtras.map((extra, key) => (
                  <div key={key} className='adminPage-offerRequests-modal-goalsExtras-label'>
                    <i class="bi bi-plus"></i>
                    <p>{extra.extra}</p>
                  </div>
                ))}

              </div>
            </div>


            <div className='adminPage-offerRequest-modal-titleContainer'>
              <h3>CÉLOK</h3>
              <div className='adminPage-offerRequests-modal-goalsExtras-goals'>

                {modalData.offerRequestGoals.map((goal, key) => (
                  <div key={key} className='adminPage-offerRequests-modal-goalsExtras-label'>
                    <i class="bi bi-plus"></i>
                    <p>{goal.goal}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --------- ÜZENET -------- */}
          <div className='adminPage-offerRequest-modal-titleContainer'>
            <h3>ÜZENET</h3>
            <div className='adminPage-offerRequests-modal-message'>
              <p>
                {modalData.offerRequest.message}
              </p>
            </div>
          </div>

          {/* --------- STÁTUSZOK -------- */}
          <div className='adminPage-offerRequest-modal-titleContainer'>
            <h3>STÁTUSZOK</h3>
            <div className='adminPage-offerRequests-modal-status'>
              {statuses.map((status, key) => (
                <button key={key} className={`${status.value === modalData.offerRequest.status ? "active" : ""}`} onClick={() => handleUpdateStatus(modalData.offerRequest.id, status.value)}>{status.label}</button>
              ))}
            </div>
          </div>


          <div className='adminPage-offerRequests-modal-footer'>
            <div className='adminPage-offerRequests-modal-footer-dates'>
              <p>Bérkezett: {modalData.offerRequest.createdAt}</p>
              <p>Frissitve: {modalData.offerRequest.updatedAt}</p>
            </div>
            <div className='adminPage-offerRequests-modal-footer-buttons'>
              <button onClick={() => setShowModal(false)}>Kilépés</button>
            </div>
          </div>

        </div>
      )}

      {/* --------- Modal email küldő ablak ------------ */}
      {showEmailModal && emailModalData && (
        <OfferMailModal emailModalData={emailModalData} setShowEmailModal={setShowEmailModal} addToast={addToast} />
      )}

    </>
  )
}
