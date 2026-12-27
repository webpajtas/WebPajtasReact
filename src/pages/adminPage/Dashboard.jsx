import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/adminPage/Sidebar'
import "../adminPageCss/Dashboard.css";
import OfferRequests from '../../pages/adminPage/OfferRequests';

export default function Dashboard({ addToast }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [content, setContent] = useState("offerRequests");

  // -------- ADMIN JOGOSULTSÁG ELLENŐRZÉSE --------
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/components/session_checker.php`, {
      credentials: "include"
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.loggedIn === true && data.is_admin === true) {
          setIsAdmin(true);
          return;
        }
        else {
          addToast("error", "Nincs jogosultság!")
          window.location.href = "/admin-panel";
        }
      })
      .catch(() => {
        addToast("error", "Hiba történt az ellenőrzés közben!");
        window.location.href = "/admin-panel";
      })

  }, [])



  return (
    <>
      {isAdmin && (
        <div className='adminPage'>
          <Sidebar content={content} setContent={setContent} />

          <div className='adminPage-content'>

            {content === "offerRequests" && (
              <OfferRequests addToast={addToast} />
            )}


          </div>


        </div>
      )}
    </>
  )
}