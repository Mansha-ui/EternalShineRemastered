import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login"); // Redirect if not logged in
    }
  }, []);

  return (
    <div>
      <h1>Admin Dashboard – Eternal Shine</h1>
      <p>Welcome! You are logged in.</p>
    </div>
  );
};

export default AdminDashboard;