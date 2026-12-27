import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "../LandingPageComponentsCss/ReferencesSection.css";
import work1 from "../../img/references/work1.webp";
import { MoveLeft, MoveRight } from 'lucide-react';

export default function ReferencesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  // ------------------------------- Animáció ---------------------------------
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('showReferences');
        }
      })
    })
    const hiddenElements = document.querySelectorAll('.hiddenReferences');
    hiddenElements.forEach((el) => observer.observe(el));
  }, [])


  // ------------------------------- Lapozás ---------------------------------
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);



  const references = [
    {
      image: work1,
      title: "ÁramPont",
      description: "Modern, letisztult weboldal. Ez egy bemutató weboldal",
      link: ""
    }
  ];

  const isMobile = screenWidth <= 768;

  const cardsToShow =
    screenWidth <= 1100 ? 1 :
      screenWidth <= 1500 ? 2 : 3;

  const visibleCards = Math.min(cardsToShow, references.length);

  const maxIndex = Math.max(0, references.length - visibleCards);

  const sliderWidth = isMobile
    ? "280px"
    : visibleCards === 1
      ? "404px"
      : visibleCards === 2
        ? "calc(808px + 1.9rem)"
        : "calc(1212px + 3.8rem)";

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className='landingPage-references hiddenReferences' id='referencia'>
      <div className='landingPage-references-text'>
        <h2>REFERENCIAMUNKÁK</h2>
        <h3>Munkák, amelyek mögött valódi elképzelések állnak.</h3>
        <p>Ismerd meg korábbi munkáimat, és bemutató projektjeim, minden tervet az adott vállalkozás igényeihez és céljaihoz igazítottam.</p>
      </div>


      <div className='landingPage-references-projects'>

        {maxIndex > 0 && (
          <button
            className='references-arrow'
            onClick={prevSlide}
            disabled={currentIndex === 0}
          >
            <i><MoveLeft size={25} strokeWidth={2} /></i>
          </button>
        )}

        <div
          className='landingPage-references-slider'
          style={{ width: sliderWidth }}
        >

          <div
            className='references-track'
            style={{ '--slide-index': currentIndex }}
          >

            {references.map((item, index) => (
              <div className='reference-card' key={index}>
                <img src={item.image} alt={`Referencia kép ${index + 1}`} loading='lazy' />

                <div className='reference-overlay'>

                  <div className='reference-overlay-text'>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  {item.link ? (
                    <Link to={item.link}>Weboldal megtekintése</Link>
                  ) : ""}


                </div>
              </div>
            ))}

          </div>

        </div>

        {maxIndex > 0 && (
          <button
            className='references-arrow'
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
          >
            <i><MoveRight size={25} strokeWidth={2} /></i>
          </button>
        )}

      </div>
    </section>
  )
}
