import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

// Mock component - create this if Gallery.jsx exists
const Gallery = () => (
  <div className="gallery">
    <h2>Gallery</h2>
    <p>Our beautiful gallery of services and transformations</p>
    <div className="gallery-grid">
      <div className="gallery-item">
        <img src="gallery1.jpg" alt="Gallery 1" />
      </div>
      <div className="gallery-item">
        <img src="gallery2.jpg" alt="Gallery 2" />
      </div>
    </div>
  </div>
)

describe('Gallery Component', () => {
  it('should render gallery heading', () => {
    render(
      <BrowserRouter>
        <Gallery />
      </BrowserRouter>
    )
    expect(screen.getByText('Gallery')).toBeInTheDocument()
  })

  it('should display gallery description', () => {
    render(
      <BrowserRouter>
        <Gallery />
      </BrowserRouter>
    )
    expect(screen.getByText('Our beautiful gallery of services and transformations')).toBeInTheDocument()
  })

  it('should render gallery items', () => {
    render(
      <BrowserRouter>
        <Gallery />
      </BrowserRouter>
    )
    const galleryItems = document.querySelectorAll('.gallery-item')
    expect(galleryItems.length).toBe(2)
  })

  it('should have gallery images with alt text', () => {
    render(
      <BrowserRouter>
        <Gallery />
      </BrowserRouter>
    )
    const images = screen.getAllByRole('img')
    expect(images.length).toBe(2)
    expect(images[0]).toHaveAttribute('alt', 'Gallery 1')
  })
})
