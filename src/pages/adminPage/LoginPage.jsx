import React, { useEffect, useState } from 'react'
import "../adminPageCss/LoginPage.css"

export default function LoginPage({ addToast }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");


    // -------- ADMIN JOGOSULTSÁG ELLENŐRZÉSE --------
    useEffect(() => {
        fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/components/session_checker.php`, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.loggedIn === true && data.is_admin === true) {
                    addToast("success", "Sikeres azonositás, már be vagy jelentkezve!")
                    window.location.href = "/admin-panel/dashboard";
                    return;
                }
                else {
                    return;
                }
            })
            .catch(() => {
                addToast("error", "Hiba történt az ellenőrzés közben!");
                // window.location.href = "/admin-panel";
            })

    }, [])


    // --- BEJELENTKEZÉS ---
    const submitLogin = (e) => {
        e.preventDefault();

        fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/adminPageLogin.php`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setUsername("");
                    setPassword("");
                    console.log("Sikeres bejelentkezés!")
                    window.location.href = "/admin-panel/dashboard";
                }
                else {
                    setUsername("");
                    setPassword("");
                    // console.log(data.error);
                }
            })
            .catch(() => console.log("Sikertelen bejelentkezés!"))

    }

    return (
        <div className='adminPanel-loginPage'>

            <form className='loginPage-form' onSubmit={submitLogin}>

                <div className='loginPage-form-inputs'>
                    <div className='loginPage-form-input'>
                        <label htmlFor="username">Felhasználónév</label>
                        <input id='username' type="text" required value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className='loginPage-form-input'>
                        <label htmlFor="password">Jelszó</label>
                        <input id='password' type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                </div>

                <button type='submit'>Bejelentkezés</button>

            </form>



        </div>
    )
}
