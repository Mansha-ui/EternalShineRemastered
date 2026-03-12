# Unit Testing Guide

## Setup Complete ✅

Your React project is now configured with **Vitest** and **React Testing Library** for comprehensive unit testing.

## Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode (interactive dashboard)
npm run test:ui

# Generate coverage report
npm run test:coverage

# Run tests in watch mode
npm test -- --watch
```

## Test Files Structure

All test files are organized alongside their corresponding components:

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.test.jsx        ← Test file
│   ├── Gallery.jsx
│   └── Gallery.test.jsx        ← Test file
├── Pages/
│   ├── Home.jsx
│   ├── Home.test.jsx           ← Test file
│   ├── Login.jsx
│   ├── Login.test.jsx          ← Test file
│   ├── BookAppointment.jsx
│   ├── BookAppointment.test.jsx ← Test file
│   └── Register.jsx
├── test/
│   ├── setup.js                ← Test configuration
│   └── testUtils.js            ← Shared test utilities
```

## Test Coverage Included

 **Navbar Component Tests**
- Rendering brand name
- Token presence/absence
- Logout functionality
- LocalStorage interaction

**Home Page Tests**
- Hero section content
- Navigation buttons
- Feature cards rendering
- Component composition

✅ **Login Page Tests**
- Form field validation
- Input types
- Navigation links
- Form structure

 **Register Page Tests**
- All input fields
- Submit button
- Login link
- Required attributes

 **Book Appointment Tests**
- Form fields
- Service selection
- Date/time inputs
- Notes textarea
- Confirmation button

 **Gallery Component Tests**
- Image rendering
- Alt text verification
- Gallery grid structure

## Key Testing Patterns Used

### 1. Component Rendering
```javascript
it('should render the heading', () => {
  render(<Component />)
  expect(screen.getByText('Expected Text')).toBeInTheDocument()
})
```

### 2. User Interaction
```javascript
it('should handle click events', () => {
  render(<Component />)
  const button = screen.getByText('Click me')
  fireEvent.click(button)
  // Assert result
})
```

### 3. Form Testing
```javascript
it('should accept input', () => {
  render(<Component />)
  const input = screen.getByPlaceholderText('Enter text')
  fireEvent.change(input, { target: { value: 'test' } })
  expect(input.value).toBe('test')
})
```

### 4. localStorage Testing
```javascript
it('should access localStorage', () => {
  localStorage.setItem('token', 'test-token')
  expect(localStorage.getItem('token')).toBe('test-token')
  localStorage.removeItem('token')
})
```

## Test Utilities

Import and use helper functions from `testUtils.js`:

```javascript
import { renderWithRouter, mockLocalStorage, waitForAsync } from '../test/testUtils'

// Use custom render with Router
renderWithRouter(<Component />)

// Mock localStorage
const storage = mockLocalStorage()
```

## Adding More Tests

When creating new components, follow this pattern:

1. Create component file: `MyComponent.jsx`
2. Create test file: `MyComponent.test.jsx`
3. Write tests covering:
   - Rendering
   - User interactions
   - Props validation
   - Error states
   - Async operations (if any)

Example:
```javascript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected')).toBeInTheDocument()
  })
})
```


**Do:**
- Test user behavior, not implementation
- Use semantic queries (getByRole, getByLabelText)
- Keep tests focused and simple
- Use descriptive test names
- Mock external dependencies
- Test edge cases

 **Don't:**
- Test component internals
- Use overly specific selectors
- Create fragile tests that break easily
- Test library internals
- Skip error cases

## Coverage Goals

Aim for:
- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

Check coverage:
```bash
npm run test:coverage
```

## IDE Integration

VS Code automatically recognizes test files with `.test.js` or `.test.jsx` extensions.
Use the Test Explorer extension for visual test running and debugging.

## Debugging Tests

```bash
# Run tests with Node debugger
node --inspect-brk ./node_modules/vitest/vitest.mjs run test.js
```

Or in VS Code, set breakpoints and use the Debug Test feature.

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library Docs](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

Happy Testing! 
