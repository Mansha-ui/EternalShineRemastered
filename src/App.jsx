import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./Pages/Home"
import Services from "./Pages/services"
import BookAppointment from "./Pages/BookAppointment"
import Login from "./Pages/login"
import Register from "./Pages/Register"
import AdminDashboard from "./Pages/AdminDashboard"
import FAQ from "./Pages/FAQ"
import Contact from "./Pages/Contact"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/appointment" element={<BookAppointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App