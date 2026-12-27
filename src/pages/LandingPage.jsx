import React from 'react'
import "../css/landingPage.css";

import HeroSection from "../pages/LandingPageComponents/HeroSection";
import ServicesSection from "../pages/LandingPageComponents/ServicesSection";
import WhyUsSection from "../pages/LandingPageComponents/WhyUsSection";
import WhoToBuySection from "../pages/LandingPageComponents/WhoToBuySection";
import HowWeWorkSection from "../pages/LandingPageComponents/HowWeWorkSection";
import ReferencesSection from "../pages/LandingPageComponents/ReferencesSection";
import PricesSection from "../pages/LandingPageComponents/PricesSection";
import PricesMaintenanceSection from "../pages/LandingPageComponents/PricesMaintenanceSection";
import FaqSection from "../pages/LandingPageComponents/FaqSection";
import OfferRequestSection from "../pages/LandingPageComponents/OfferRequestSection";

export default function LandingPage({ addToast }) {


  return (
    <div className='landingPage'>

      <main>
        {/* ------------------------------------------------HERO SECTION---------------------------------------- */}

        <HeroSection></HeroSection>

        {/* ------------------------------------------------SZOLGÁLTATÁSAINK SECTION---------------------------------------- */}

        <ServicesSection></ServicesSection>


        {/* ------------------------------------------------KINEK AJÁNLJUK SECTION---------------------------------------- */}

        <WhoToBuySection></WhoToBuySection>

        {/* ------------------------------------------------MIÉRT MINKET VÁLASSZ SECTION---------------------------------------- */}

        <WhyUsSection></WhyUsSection>

        {/* ------------------------------------------------HOGYAN DOLGOZUNK? SECTION---------------------------------------- */}

        <HowWeWorkSection></HowWeWorkSection>

        {/* ------------------------------------------------REFERENCIA MUNKÁINK SECTION---------------------------------------- */}

        <ReferencesSection></ReferencesSection>

        {/* ------------------------------------------------CSOMAGJAINK SECTION---------------------------------------- */}

        <PricesSection></PricesSection>

        {/* ------------------------------------------------KARBANTARTÁSI ELŐFIZETÉSES CSOMAGJAINK SECTION---------------------------------------- */}

        <PricesMaintenanceSection></PricesMaintenanceSection>

        {/* ------------------------------------------------Gyakran ismételt kérdések SECTION---------------------------------------- */}

        <FaqSection></FaqSection>

        {/* ------------------------------------------------Ajánlatkérés SECTION---------------------------------------- */}

        <OfferRequestSection addToast={addToast}></OfferRequestSection>
      </main>




    </div>
  )
}
