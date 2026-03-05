import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./Pages/Home"
import Services from "./Pages/services"
import BookAppointment from "./Pages/BookAppointment"
import Login from "./Pages/login"
import AdminDashboard from "./Pages/AdminDashboard"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/appointment" element={<BookAppointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/register" element={<Register />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App