import React from 'react'
import "./Sidebar.css";
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ content, setContent }) {
  const navigate = useNavigate();

  const liElements = [
    {
      id: 1,
      name: "offerRequests",
      icon: "bi bi-bar-chart",
      title: "Ajánlatkérések"
    }
  ]


  const handleLogOut = () => {
    fetch(`${process.env.REACT_APP_API_BASE_URL}/adminPage/logOut.php`, {
      method: "POST",
      credentials: "include"
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          console.log("Sikeres kijelentkezés!");
          navigate("/", { replace: true });
        }
        else {
          console.log("Sikertelen kijelentkezés!")
        }

      })
  }


  return (
    <aside className='sidebar'>

      <div className='sidebar-topLogout'>
        <h3>Admin</h3>
        <button href="/" onClick={handleLogOut}>
          <i><LogOut size={22} strokeWidth={1.8} /></i>
        </button>
      </div>

      <ul>
        {liElements.map((li) => (
          <li className={`${content === li.name ? "li-active" : ""}`} key={li.id} onClick={() => setContent(li.name)}>
            <i class={`${li.icon}`}></i>
            <p>{li.title}</p>
          </li>
        ))}

      </ul>

    </aside>
  )
}
