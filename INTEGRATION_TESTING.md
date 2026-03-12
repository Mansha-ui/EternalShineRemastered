# Integration Testing Guide

## Overview

Integration tests verify that multiple components/features work together correctly. While unit tests focus on individual components in isolation, integration tests test the flow and interactions between them.

## Integration Test Examples

### 1. Authentication Flow

```javascript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

describe('Authentication Flow - Integration', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('should complete full login flow', async () => {
    // Render the login page
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    )

    // User enters credentials
    const emailInput = screen.getByPlaceholderText('Email')
    const passwordInput = screen.getByPlaceholderText('Password')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })

    // User submits form
    const submitBtn = screen.getByRole('button', { name: /login/i })
    fireEvent.click(submitBtn)

    // Token should be stored
    await waitFor(() => {
      expect(localStorage.getItem('token')).toBeTruthy()
    })
  })
})
```

### 2. Navigation Flow

```javascript
describe('Navigation Flow - Integration', () => {
  it('should navigate between pages correctly', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )

    // Start on home page
    expect(screen.getByText('Eternal Shine Beauty Salon')).toBeInTheDocument()

    // Click Services button
    const servicesBtn = screen.getByRole('button', { name: /services/i })
    fireEvent.click(servicesBtn)

    // Should navigate to services page
    expect(screen.getByText('Our Services')).toBeInTheDocument()

    // Click back to home
    const homeBtn = screen.getByRole('button', { name: /home/i })
    fireEvent.click(homeBtn)

    // Should return to home
    expect(screen.getByText('Eternal Shine Beauty Salon')).toBeInTheDocument()
  })
})
```

### 3. Appointment Booking Flow

```javascript
describe('Appointment Booking - Integration', () => {
  it('should complete appointment booking flow', async () => {
    render(
      <BrowserRouter>
        <BookAppointmentPage />
      </BrowserRouter>
    )

    // Fill in appointment details
    fireEvent.change(screen.getByPlaceholderText('Full Name'), {
      target: { value: 'John Doe' }
    })
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'john@example.com' }
    })
    fireEvent.change(screen.getByPlaceholderText('Phone Number'), {
      target: { value: '1234567890' }
    })

    // Select service
    const serviceSelect = screen.getByRole('combobox')
    fireEvent.change(serviceSelect, { target: { value: 'haircut' } })

    // Select date and time
    const dateInput = document.querySelector('input[type="date"]')
    const timeInput = document.querySelector('input[type="time"]')
    fireEvent.change(dateInput, { target: { value: '2024-03-20' } })
    fireEvent.change(timeInput, { target: { value: '10:00' } })

    // Add notes
    fireEvent.change(screen.getByPlaceholderText('notes'), {
      target: { value: 'Please be gentle' }
    })

    // Submit appointment
    const submitBtn = screen.getByRole('button', { name: /confirm/i })
    fireEvent.click(submitBtn)

    // Verify success (with mock API)
    await waitFor(() => {
      expect(screen.getByText(/appointment confirmed/i)).toBeInTheDocument()
    })
  })
})
```

## Test Organization Strategy

### File Structure for Integration Tests
```
src/
├── test/
│   ├── integration/
│   │   ├── auth.integration.test.js
│   │   ├── booking.integration.test.js
│   │   ├── navigation.integration.test.js
│   │   └── profile.integration.test.js
│   ├── unit/
│   │   ├── components/
│   │   └── utils/
│   ├── e2e/
│   │   └── user-flows.e2e.test.js
│   └── setup.js
```

## Common Integration Testing Patterns

### 1. Testing with Mock API Responses
```javascript
import { describe, it, expect, vi, beforeEach } from 'vitest'

describe('API Integration', () => {
  beforeEach(() => {
    // Mock fetch or axios
    vi.mock('axios', () => ({
      default: {
        get: vi.fn(() => Promise.resolve({
          data: [
            { id: 1, name: 'Service 1' },
            { id: 2, name: 'Service 2' }
          ]
        }))
      }
    }))
  })

  it('should load and display services', async () => {
    render(<ServicesList />)
    
    // Wait for data to load
    await waitFor(() => {
      expect(screen.getByText('Service 1')).toBeInTheDocument()
      expect(screen.getByText('Service 2')).toBeInTheDocument()
    })
  })
})
```

### 2. Testing Form Submission with Validation
```javascript
describe('Form Submission', () => {
  it('should validate and submit form', async () => {
    render(<ContactForm />)

    // Submit without filling form
    const submitBtn = screen.getByRole('button', { name: /submit/i })
    fireEvent.click(submitBtn)

    // Should show validation errors
    expect(screen.getByText('Name is required')).toBeInTheDocument()

    // Fill form
    fireEvent.change(screen.getByPlaceholderText('Name'), {
      target: { value: 'John' }
    })
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'john@example.com' }
    })

    // Submit again
    fireEvent.click(submitBtn)

    // Should submit successfully
    await waitFor(() => {
      expect(screen.getByText('Message sent!')).toBeInTheDocument()
    })
  })
})
```

### 3. Testing State Persistence
```javascript
describe('State Persistence', () => {
  it('should persist user preferences', () => {
    const { unmount } = render(<App />)

    // Change theme
    const themeToggle = screen.getByRole('button', { name: /theme/i })
    fireEvent.click(themeToggle)

    // Check localStorage
    expect(localStorage.getItem('theme')).toBe('dark')

    // Unmount and remount
    unmount()
    render(<App />)

    // Theme should still be dark
    expect(document.body).toHaveClass('dark-theme')
  })
})
```

## Running Integration Tests

```bash
# Run all tests
npm test

# Run only integration tests
npm test -- integration

# Run with coverage
npm run test:coverage

# Run in watch mode
npm test -- --watch

# Run UI dashboard
npm run test:ui
```

## Best Practices

✅ **Do:**
- Test complete user workflows
- Mock external APIs and dependencies
- Use semantic queries for elements
- Test error scenarios
- Keep tests maintainable and readable
- Use meaningful test descriptions
- Test accessibility (a11y)

❌ **Don't:**
- Test library implementation
- Hardcode test data in multiple places
- Create interdependent tests (tests should run independently)
- Test styling/CSS
- Ignore error cases
- Make tests too specific (fragile tests)

## Coverage Goals

- **Unit Tests**: 80%+ coverage
- **Integration Tests**: Key user flows
- **E2E Tests**: Critical paths only

## Debugging Integration Tests

### 1. Print DOM
```javascript
import { render, screen } from '@testing-library/react'

it('should debug', () => {
  const { debug } = render(<Component />)
  debug() // Prints rendered HTML
})
```

### 2. Testing Library Playground
```javascript
it('should debug', () => {
  render(<Component />)
  screen.logTestingPlaygroundURL() // Click link to debug interactively
})
```

### 3. Add console logs
```javascript
it('should debug', () => {
  const element = screen.getByText('text')
  console.log(element) // Inspect element
})
```

## Advanced Topics

### Testing with Context API
```javascript
const TestWrapper = ({ children }) => (
  <UserProvider>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </UserProvider>
)

render(<Component />, { wrapper: TestWrapper })
```

### Testing Custom Hooks
```javascript
import { renderHook, act } from '@testing-library/react'
import { useCounter } from './hooks'

it('should update counter', () => {
  const { result } = renderHook(() => useCounter())
  
  act(() => {
    result.current.increment()
  })
  
  expect(result.current.count).toBe(1)
})
```

---

For more details, see [TESTING.md](TESTING.md) and [TEST_QUICK_START.md](TEST_QUICK_START.md)
