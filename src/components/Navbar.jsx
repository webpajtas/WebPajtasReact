import React, { useEffect, useState } from 'react'
import logo from "../img/logos/webpajtasLogo.png";
import "../css/navbar.css";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navbarLinks = [
        {
            id: 1,
            title: "Szolgáltatások",
            link: "/#szolgaltatasok"
        },
        {
            id: 2,
            title: "Referenciák",
            link: "/#referencia"
        },
        {
            id: 3,
            title: "Árak",
            link: "/#csomagjaink"
        },
        {
            id: 4,
            title: "Karbantartás",
            link: "/#karbantartas"
        },
        {
            id: 5,
            title: "GYIK",
            link: "/#gyakran-ismetelt-kerdesek"
        },
        {
            id: 6,
            title: "Kapcsolat",
            link: "/#ajanlatkeres"
        }
    ]

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, [])


    return (
        <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

            {/* Navbar Logo */}
            <div className='navbar-logo'>
                <a href="/">
                    <img src={logo} alt="" />
                </a>
            </div>

            {/* -------------------------- Desktopos Navbar Linkek ------------------------------ */}
            {/* Navbar Linkek */}
            <div className={`
                    navbar-links
                    ${scrolled ? "navbar-scrolled-linksDark" : "navbar-scrolled-linksLight"}
                `}>

                <ul>
                    {navbarLinks.map((li) => (
                        <li key={li.id}>
                            <a href={li.link}>
                                {li.title}
                            </a>
                        </li>
                    ))}

                </ul>

            </div>

            {/* Navbar CTA Gomb */}
            <div className="navbar-cta">
                <a href='#ajanlatkeres'>
                    Ajánlatkérés
                </a>
            </div>


            {/* -------------------------- Mobilos Navbar Linkek ------------------------------ */}


            {/* --- Mobil Hamburger Menü --- */}
            <div className='navbar-mobileMenu'>
                <button
                    type='button'
                    className={`navbar-menu-button ${scrolled ? "navbar-menu-buttonDark" : ""} ${menuOpen ? "navbar-menu-button-open" : ""}`}
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Menü megnyitása"
                    aria-expanded={menuOpen}
                >
                    {/* <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"} ${scrolled ? "navbar-menu-buttonDark" : "navbar-menu-buttonBlue"}`}></i> */}
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* --- Mobil Linkek --- */}
            <div className={`navbar-mobilePanel ${menuOpen ? "navbar-mobilePanel-open" : ""}`}>

                <ul>
                    {navbarLinks.map((li) => (
                        <li key={li.id}>
                            <a href={li.link} onClick={() => setMenuOpen(false)}>
                                {li.title}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    className='navbar-mobilePanel-cta'
                    href="/#ajanlatkeres"
                    onClick={() => setMenuOpen(false)}
                >
                    Ajánlatkérés
                </a>



            </div>

        </nav>
    )
}
