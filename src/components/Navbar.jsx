import React from "react"
import { useNavigate } from "react-router-dom"
import "./Navbar.css"

function Navbar(){
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return(
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">✨ Eternal Shine Beauty Salon</div>
        {token && (
          <button className="navbar-logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar