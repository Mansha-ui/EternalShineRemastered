import React, { useState } from "react"
import "../styles/Gallery.css"

function Gallery(){
  const [selectedCategory, setSelectedCategory] = useState("all")

  const galleryItems = [
    {
      id: 1,
      category: "hair",
      title: "Hair Transformation",
      before: "👎",
      after: "👍",
      description: "Stunning hair makeover"
    },
    {
      id: 2,
      category: "makeup",
      title: "Bridal Makeup",
      before: "👎",
      after: "👍",
      description: "Glowing bridal look"
    },
    {
      id: 3,
      category: "nails",
      title: "Nail Art Design",
      before: "👎",
      after: "👍",
      description: "Creative nail design"
    },
    {
      id: 4,
      category: "facial",
      title: "Skin Transformation",
      before: "👎",
      after: "👍",
      description: "Clear radiant skin"
    },
    {
      id: 5,
      category: "hair",
      title: "Color Transformation",
      before: "👎",
      after: "👍",
      description: "Vibrant hair color"
    },
    {
      id: 6,
      category: "makeup",
      title: "Party Makeup",
      before: "👎",
      after: "👍",
      description: "Evening glamour"
    }
  ]

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  const categories = ["all", "hair", "makeup", "nails", "facial"]

  return(
    <div className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2>Gallery - Before & After</h2>
          <p>See the transformation our clients experience</p>
        </div>

        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="gallery-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="before-after">
                <div className="before">
                  <div className="transform-emoji">{item.before}</div>
                  <p>Before</p>
                </div>
                <div className="arrow">→</div>
                <div className="after">
                  <div className="transform-emoji">{item.after}</div>
                  <p>After</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
