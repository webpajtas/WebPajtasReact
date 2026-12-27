import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import { useState } from "react";
import Dashboard from "./pages/adminPage/Dashboard";
import LoginPage from "./pages/adminPage/LoginPage";
import ToastBox from "./components/ToastBox";
import NewOfferRequest from "./pages/otherPages/NewOfferRequest";
import Aszf from "./pages/otherPages/Aszf";
import PrivacyPolicy from "./pages/otherPages/PrivacyPolicy";

function App() {
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (type, text) => {
    const id = Date.now() + Math.random();

    const newToast = {
      id: id,
      text: text,
      type: type,
      icon: type === "success" ? "bi bi-check-lg" : "bi bi-x-lg"
    };
    setToasts(prev => [...prev, newToast])

    setTimeout(() => removeToast(id), 4000);
  }
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (

    <BrowserRouter>

      <div className='app'>
        {/* TOAST ÜZENETEK */}
        {toasts.length > 0 && (
          <ToastBox toasts={toasts} removeToast={removeToast} />
        )}

        <CookieConsent showSettings={showCookieSettings} setShowSettings={setShowCookieSettings} />

        <Navbar />

        <Routes>


          <Route path="/" element={<LandingPage addToast={addToast} />} />
          <Route path="/sikeres-ajanlatkeres" element={<NewOfferRequest />} />

          <Route path="/admin-panel" element={<LoginPage addToast={addToast} />} />
          <Route path="/admin-panel/dashboard" element={<Dashboard addToast={addToast} />} />

          <Route path="/adatkezelesi-tajekoztato" element={<PrivacyPolicy />} />
          <Route path="/aszf" element={<Aszf />} />


        </Routes>
        <Footer onOpenCookieSettings={() => setShowCookieSettings(true)} />
      </div>
    </BrowserRouter>
  )
}

export default App;
