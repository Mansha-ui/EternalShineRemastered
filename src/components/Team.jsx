import React from "react"
import "../styles/Team.css"

function Team(){
  const teamMembers = [
    {
      id: 1,
      name: "Sophia Williams",
      role: "Lead Stylist",
      specialty: "Hair Design & Coloring",
      image: "💇‍♀️",
      experience: "8+ years"
    },
    {
      id: 2,
      name: "Rachel Smith",
      role: "Makeup Artist",
      specialty: "Bridal & Party Makeup",
      image: "💄",
      experience: "6+ years"
    },
    {
      id: 3,
      name: "Olivia Brown",
      role: "Skincare Specialist",
      specialty: "Facial Treatments",
      image: "💆‍♀️",
      experience: "7+ years"
    },
    {
      id: 4,
      name: "Emma Davis",
      role: "Nail Technician",
      specialty: "Nail Art & Design",
      image: "💅",
      experience: "5+ years"
    },
    {
      id: 5,
      name: "Jordan Lee",
      role: "Beauty Consultant",
      specialty: "Personalized Beauty Plans",
      image: "👩‍⚕️",
      experience: "9+ years"
    },
    {
      id: 6,
      name: "Alex Morgan",
      role: "Wellness Expert",
      specialty: "Hair Spa & Treatments",
      image: "🧖‍♀️",
      experience: "6+ years"
    }
  ]

  return(
    <div className="team-section">
      <div className="team-container">
        <div className="team-header">
          <h2>Meet Our Expert Team</h2>
          <p>Professional beauticians dedicated to making you feel beautiful</p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-avatar">{member.image}</div>
              <div className="team-content">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p className="specialty">{member.specialty}</p>
                <p className="experience">📍 {member.experience} Experience</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Team
