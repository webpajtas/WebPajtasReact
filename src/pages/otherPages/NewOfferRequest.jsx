import React from 'react'
import "../otherPagesCss/NewOfferRequest.css";
import { Check, ClipboardList, FilePenLine, Send } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function NewOfferRequest() {
  const cards = [
    {
      id: 1,
      icon: <ClipboardList size={25} strokeWidth={1.8} />,
      title: "Az igényeid áttekintése",
      text: "Átnézem a megadott információkat és a weboldallal kapcsolatos elképzeléseidet."
    },
    {
      id: 2,
      icon: <FilePenLine size={25} strokeWidth={1.8} />,
      title: "Ajánlat összeállítása",
      text: "A megadott elképzeléseid alapján meghatározom az árat és a várható elkészítési időt."
    },
    {
      id: 3,
      icon: <Send size={25} strokeWidth={1.8} />,
      title: "Ajánlat elküldése",
      text: "48 órán belül elküldöm a személyre szabott ajánlatodat a megadott e-mail-címedre."
    }
  ]


  return (
    <>
      <Helmet>
        <title>WebPajtás - Sikeres ajánlatkérés</title>
        <meta name='robots' content='noindex, follow' />
      </Helmet>


      <div className='newOfferRequest'>
        <div className='newOfferRequest-topSuccess'>
          <i><Check size={80} strokeWidth={2.5} /></i>
          <p>AJÁNLATKÉRÉS SIKERESEN ELKÜLDVE</p>
        </div>

        <div className='newOfferRequest-topText'>
          <h3>Köszönöm a bizalmadat!</h3>
          <p>  Az ajánlatkérésed sikeresen megérkezett. Áttekintem az
            elképzeléseidet, és legkésőbb 48 órán belül e-mailben
            elküldöm a személyre szabott ajánlatodat.</p>
        </div>

        <div className='newOfferRequest-cards'>
          <h4>Mi történik most?</h4>
          <div className='newOfferRequest-cards-container'>

            {/* --- Kártyák --- */}
            {cards.map((data) => (
              <div className='newOfferRequest-card' key={data.id}>
                <div className='newOfferRequest-card-top'>
                  <i>{data.icon}</i>
                  <span>0{data.id}</span>
                </div>

                <div className='newOfferRequest-card-content'>
                  <h5>{data.title}</h5>
                  <p>{data.text}</p>
                </div>

              </div>
            ))}



          </div>
        </div>

        <a href="/"><button>Vissza a főoldalra</button></a>



      </div>
    </>
  )
}
