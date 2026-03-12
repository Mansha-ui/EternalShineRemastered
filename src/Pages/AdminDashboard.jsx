import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    upcomingAppointments: 0,
    completedAppointments: 0,
    totalUsers: 0,
    totalServices: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    const isAdmin = localStorage.getItem("isAdmin");

    if (!token) {
      navigate("/login");
    } else if (!isAdmin) {
      navigate("/");
    } else {
      setUserName(name || "Admin");
      fetchDashboardData();
      setLoading(false);
    }
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      // Fetch appointments
      const appointmentsRes = await fetch(
        "http://localhost:5000/api/appointments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (appointmentsRes.ok) {
        const appointmentsData = await appointmentsRes.json();
        setAppointments(Array.isArray(appointmentsData) ? appointmentsData : []);
      }

      // Fetch users
      const usersRes = await fetch("http://localhost:5000/api/users", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsers(Array.isArray(usersData) ? usersData : []);
      }

      // Fetch services
      const servicesRes = await fetch("http://localhost:5000/api/services", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServices(Array.isArray(servicesData) ? servicesData : []);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    if (appointments.length > 0) {
      const upcoming = appointments.filter(
        (apt) => new Date(apt.date) > new Date()
      );
      const completed = appointments.filter(
        (apt) => new Date(apt.date) <= new Date()
      );

      setStats({
        totalAppointments: appointments.length,
        upcomingAppointments: upcoming.length,
        completedAppointments: completed.length,
        totalUsers: users.length,
        totalServices: services.length,
      });
    }
  }, [appointments, users, services]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  const handleDeleteAppointment = async (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      try {
        const response = await fetch(
          `http://localhost:5000/api/appointments/${id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.ok) {
          setAppointments(appointments.filter((apt) => apt._id !== id));
        }
      } catch (error) {
        console.error("Error deleting appointment:", error);
      }
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/users/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.ok) {
          setUsers(users.filter((user) => user._id !== id));
        }
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="dashboard-container">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        {/* Admin Header */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>🔐 Admin Dashboard</h1>
            <p>Manage salon operations, appointments, and users</p>
          </div>
          <div className="admin-user-info">
            <span>Welcome, {userName}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <h3>Total Appointments</h3>
            <div className="stat-value">{stats.totalAppointments}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏰</div>
            <h3>Upcoming</h3>
            <div className="stat-value">{stats.upcomingAppointments}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <h3>Completed</h3>
            <div className="stat-value">{stats.completedAppointments}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <h3>Total Users</h3>
            <div className="stat-value">{stats.totalUsers}</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💄</div>
            <h3>Services</h3>
            <div className="stat-value">{stats.totalServices}</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📊 Overview
          </button>
          <button
            className={`tab-btn ${activeTab === "appointments" ? "active" : ""}`}
            onClick={() => setActiveTab("appointments")}
          >
            📅 Appointments
          </button>
          <button
            className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            👥 Users
          </button>
          <button
            className={`tab-btn ${activeTab === "services" ? "active" : ""}`}
            onClick={() => setActiveTab("services")}
          >
            💅 Services
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="overview-section">
              <div className="overview-grid">
                <div className="overview-card">
                  <h3>📈 Statistics</h3>
                  <div className="stats-list">
                    <div className="stat-item">
                      <span>Total Appointments:</span>
                      <strong>{stats.totalAppointments}</strong>
                    </div>
                    <div className="stat-item">
                      <span>Upcoming Appointments:</span>
                      <strong>{stats.upcomingAppointments}</strong>
                    </div>
                    <div className="stat-item">
                      <span>Completed Appointments:</span>
                      <strong>{stats.completedAppointments}</strong>
                    </div>
                    <div className="stat-item">
                      <span>Active Users:</span>
                      <strong>{stats.totalUsers}</strong>
                    </div>
                    <div className="stat-item">
                      <span>Available Services:</span>
                      <strong>{stats.totalServices}</strong>
                    </div>
                  </div>
                </div>

                <div className="overview-card">
                  <h3>🎯 System Status</h3>
                  <div className="status-items">
                    <div className="status-item">
                      <span className="status-badge online">●</span>
                      <span>Server Online</span>
                    </div>
                    <div className="status-item">
                      <span className="status-badge online">●</span>
                      <span>Database Connected</span>
                    </div>
                    <div className="status-item">
                      <span className="status-badge online">●</span>
                      <span>All Systems Operational</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="recent-section">
                <h3>📌 Recent Appointments</h3>
                <div className="recent-list">
                  {appointments.slice(0, 5).map((apt) => (
                    <div key={apt._id} className="recent-item">
                      <div className="recent-info">
                        <h4>{apt.name || "N/A"}</h4>
                        <p>{apt.service || "N/A"}</p>
                        <span className="recent-date">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time || "N/A"}
                        </span>
                      </div>
                      <span
                        className={`recent-status ${
                          new Date(apt.date) > new Date()
                            ? "upcoming"
                            : "completed"
                        }`}
                      >
                        {new Date(apt.date) > new Date()
                          ? "Upcoming"
                          : "Completed"}
                      </span>
                    </div>
                  ))}
                  {appointments.length === 0 && (
                    <p className="no-data">No appointments found</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === "appointments" && (
            <div className="appointments-section">
              <h3>📅 All Appointments ({appointments.length})</h3>
              <div className="table-container">
                {appointments.length > 0 ? (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Client</th>
                        <th>Service</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map((apt) => (
                        <tr key={apt._id}>
                          <td>
                            {new Date(apt.date).toLocaleDateString()}
                          </td>
                          <td>{apt.time || "N/A"}</td>
                          <td>{apt.name || "N/A"}</td>
                          <td>{apt.service || "N/A"}</td>
                          <td>
                            <span
                              className={`status-badge ${
                                new Date(apt.date) > new Date()
                                  ? "upcoming"
                                  : "completed"
                              }`}
                            >
                              {new Date(apt.date) > new Date()
                                ? "Upcoming"
                                : "Completed"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="delete-btn"
                              onClick={() => handleDeleteAppointment(apt._id)}
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="no-data">No appointments found</p>
                )}
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="users-section">
              <h3>👥 Registered Users ({users.length})</h3>
              <div className="table-container">
                {users.length > 0 ? (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Joined</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user._id}>
                          <td>{user.name || "N/A"}</td>
                          <td>{user.email || "N/A"}</td>
                          <td>{user.phone || "N/A"}</td>
                          <td>
                            {user.createdAt
                              ? new Date(user.createdAt).toLocaleDateString()
                              : "N/A"}
                          </td>
                          <td>
                            <button
                              className="delete-btn"
                              onClick={() => handleDeleteUser(user._id)}
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="no-data">No users found</p>
                )}
              </div>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === "services" && (
            <div className="services-section">
              <h3>💅 Available Services ({services.length})</h3>
              <div className="services-grid">
                {services.length > 0 ? (
                  services.map((service) => (
                    <div key={service._id} className="service-card">
                      <h4>{service.name || "Service"}</h4>
                      <p>{service.description || "No description"}</p>
                      <div className="service-info">
                        <span className="price">${service.price || "0"}</span>
                        <span className="duration">
                          {service.duration || "30"} min
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No services found</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;