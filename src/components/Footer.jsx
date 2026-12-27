import React from 'react';
import "../css/footer.css";
import logo from "../img/logos/webpajtasLogo.png";
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ onOpenCookieSettings }) {
    return (
        <footer className='footer'>
            <div className='footer-top'>
                <div className='footer-main'>
                    <img src={logo} alt='Logo'/>
                    <p>Modern weboldalakat készítek vállalkozások számára, amelyek profi online megjelenést biztosítanak.</p>
                    <div className='footer-mainSocial'>
                        {/* <Link><i class="bi bi-facebook"></i></Link>
                        <Link><i class="bi bi-instagram"></i></Link> */}

                    </div>
                </div>

                {/* !!!!!! ÁTIRNI MÉG !!!!!! */}
                <div className='footer-fastLinks'>
                    <h2>Gyors linkek</h2>
                    <div className='footer-fastLinksLinks'>
                        <a href='/'>Főoldal</a>
                        <a href='/#szolgaltatasok'>Szolgáltatások</a>
                        <a href='/#referencia'>Referenciák</a>
                        <a href='/#csomagjaink'>Árak</a>
                        <a href='/#karbantartas'>Karbantartás</a>
                        <a href='/#ajanlatkeres'>Kapcsolat</a>
                    </div>
                </div>

                {/* !!!!!! ÁTIRNI MÉG !!!!!! */}
                <div className='footer-services'>
                    <h2>Szolgáltatások</h2>
                    <div className='footer-servicesLinks'>
                        <a href='/#szolgaltatasok'>Weboldal készítés</a>
                        <a href='/#szolgaltatasok'>Keresőoptimalizálás</a>
                        <a href='/#szolgaltatasok'>Weboldal karbantartás</a>
                        <a href='/#szolgaltatasok'>Cégprofil beállítás</a>
                    </div>
                </div>

                <div className='footer-contact'>
                    <h2>Kapcsolat</h2>

                    <div className='footer-contact-itemsContainer'>
                        <div className='footer-contact-item'>
                            <i><Mail size={20} strokeWidth={1.8} /></i><p>info@webpajtas.hu</p>
                        </div>

                        <div className='footer-contact-item'>
                            <i><Phone size={20} strokeWidth={1.8} /></i><p>+36 30 954 6701</p>
                        </div>

                        <div className='footer-contact-item'>
                            <i><MapPin size={20} strokeWidth={1.8} /></i><p>Miskolc, Magyarország</p>
                        </div>
                    </div>


                </div>
            </div>

            <div className='footer-bottom'>
                <p>2026 WebPajtás - Minden jog fenntartva</p>
                <div className='footer-bottomDocs'>
                    <button type='button' onClick={onOpenCookieSettings}>Süti beállítások</button>
                    <Link to={"/adatkezelesi-tajekoztato"}>Adatkezelési tájékoztató</Link>
                    <Link to={"/aszf"}>ÁSZF</Link>
                </div>
            </div>




        </footer>
    )
}
