import React from "react"
import Navbar from "../components/Navbar"
import { useNavigate } from "react-router-dom"

function Home(){

  const navigate = useNavigate()

  return(
    <div>
      <Navbar/>

      <h1>Welcome to Eternal Shine Beauty Salon</h1>
      <p>Book beauty services online easily.</p>

      <div style={{marginTop:"20px"}}>

        <button onClick={() => navigate("/services")}>
          View Services
        </button>

        <button onClick={() => navigate("/appointment")} style={{marginLeft:"10px"}}>
          Book Appointment
        </button>

        <button onClick={() => navigate("/login")} style={{marginLeft:"10px"}}>
          Login
        </button>

        <button onClick={() => navigate("/admin")} style={{marginLeft:"10px"}}>
          Admin Dashboard
        </button>
        <button onClick={() => navigate("/register")} style={{marginLeft:"10px"}}>
          Register
        </button>

      </div>

    </div>
  )
}

export default Home