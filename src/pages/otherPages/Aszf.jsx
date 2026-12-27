import React from 'react'
import "../otherPagesCss/Aszf.css";
import { Link } from 'react-router-dom';

export default function Aszf() {
    const termsSections = [
        {
            id: "1",
            title: "1",
        },
        {
            id: "2",
            title: "2",
        }
    ];

    return (
        <main className="termsPage">
            <div className="termsPage-container">

                <Link to="/" className="termsPage-backLink">
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>
                    Vissza a főoldalra
                </Link>

                <header className="termsPage-header">
                    <span className="termsPage-eyebrow">
                        WEBPAJTÁS
                    </span>

                    <h1>Általános Szerződési Feltételek</h1>

                    <p>
                        Az alábbi oldal a WebPajtás szolgáltatásainak
                        igénybevételéhez kapcsolódó általános szerződési
                        feltételek helye. A dokumentum a szolgáltatás
                        feltételeit és a felek jogait, illetve kötelezettségeit
                        ismerteti.
                    </p>

                    <div className="termsPage-updateDate">
                        <i className="bi bi-calendar3" aria-hidden="true"></i>
                        <span>Hatályos ettől: [dátum]</span>
                    </div>
                </header>

                <nav
                    className="termsPage-toc"
                    aria-label="Az általános szerződési feltételek tartalomjegyzéke"
                >
                    <h2>Tartalomjegyzék</h2>

                    <ol>
                        {termsSections.map((section) => (
                            <li key={section.id}>
                                <a href={`#${section.id}`}>
                                    {section.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                <article className="termsPage-content">
                    {termsSections.map((section) => (
                        <section
                            key={section.id}
                            id={section.id}
                            className="termsPage-section"
                        >
                            <h2>{section.title}</h2>

                            <p>
                                [Ide kerül a végleges ÁSZF erre a fejezetre
                                vonatkozó szövege.]
                            </p>
                        </section>
                    ))}
                </article>

                <footer className="termsPage-footer">
                    <p>
                        Kérdésed van a szolgáltatásokkal kapcsolatban?
                        Vedd fel velem a kapcsolatot.
                    </p>

                    <Link
                        to="/#ajanlatkeres"
                        className="termsPage-contactLink"
                    >
                        Kapcsolat
                        <i
                            className="bi bi-arrow-up-right"
                            aria-hidden="true"
                        ></i>
                    </Link>

                    <Link
                        to="/adatkezelesi-tajekoztato"
                        className="termsPage-privacyLink"
                    >
                        Adatkezelési tájékoztató
                    </Link>

                    <Link to="/" className="termsPage-homeLink">
                        Vissza a főoldalra
                    </Link>
                </footer>

            </div>
        </main>
    )
}
