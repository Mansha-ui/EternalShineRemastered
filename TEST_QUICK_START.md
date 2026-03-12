# Unit Testing - Quick Reference

## Available Test Scripts

```bash
# Run tests once
npm test -- --run

# Run tests in watch mode (runs on file changes)
npm test

# Open UI dashboard for visual test runner
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## Project Test Files

### Component Tests
- **[Navbar.test.jsx](src/components/Navbar.test.jsx)** - Navigation bar component
  - Token presence/absence
  - Logout functionality
  - Navigation rendering
  
- **[Gallery.test.jsx](src/components/Gallery.test.jsx)** - Gallery display
  - Image rendering
  - Gallery structure
  - Alt text validation

### Page Tests
- **[Home.test.jsx](src/Pages/Home.test.jsx)** - Homepage
  - Hero section
  - Feature cards
  - Navigation buttons

- **[Login.test.jsx](src/Pages/Login.test.jsx)** - Login page
  - Form fields
  - Form submission
  - Navigation links

- **[Register.test.jsx](src/Pages/Register.test.jsx)** - Registration page
  - Input validation
  - Form structure
  - Required attributes

- **[BookAppointment.test.jsx](src/Pages/BookAppointment.test.jsx)** - Booking page
  - Service selection
  - Date/time inputs
  - Form submission

## Current Coverage

```
Test Files:  6 passed ✓
Total Tests: 33 passed ✓
```

## Writing New Tests

### Basic Template
```javascript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    // Arrange
    render(<MyComponent />)
    
    // Act
    // (user interactions here)
    
    // Assert
    expect(screen.getByText('Expected')).toBeInTheDocument()
  })
})
```

### Common Queries
```javascript
// Get by exact text
screen.getByText('Click me')

// Get by role (more accessible)
screen.getByRole('button', { name: /submit/i })

// Get by placeholder
screen.getByPlaceholderText('Enter email')

// Get by label text
screen.getByLabelText('Username')

// Query variants
screen.getByX() // Throws if not found
screen.queryByX() // Returns null if not found
screen.findByX() // Async - waits for element
```

### Common Assertions
```javascript
// DOM presence
expect(element).toBeInTheDocument()
expect(element).toBeVisible()

// Text content
expect(element).toHaveTextContent('text')
expect(screen.getByText('text')).toBeInTheDocument()

// Attributes
expect(input).toHaveAttribute('type', 'email')
expect(input).toHaveValue('input value')

// Classes/Styles
expect(element).toHaveClass('active')
expect(element).toHaveStyle('color: red')

// User interactions
expect(callback).toHaveBeenCalled()
expect(callback).toHaveBeenCalledWith('arg')
expect(callback).toHaveBeenCalledTimes(2)
```

## Running Single Test File
```bash
npm test -- Navbar
npm test -- src/components/Gallery.test.jsx
```

## Debugging Tests

### Option 1: Console output
```javascript
it('should debug', () => {
  const { debug } = render(<Component />)
  debug() // Prints component DOM
})
```

### Option 2: Screen output
```javascript
it('should debug', () => {
  render(<Component />)
  screen.logTestingPlaygroundURL() // Shows interactive playground
})
```

### Option 3: VS Code Debugger
```javascript
// Add debugger statement
it('should debug', () => {
  debugger // Pauses here when running with --inspect
  render(<Component />)
})
```

## Utilities Available

### From testUtils.js
```javascript
import { renderWithRouter, mockLocalStorage, waitForAsync } from '../test/testUtils'

// Render with BrowserRouter
renderWithRouter(<MyComponent />)

// Mock localStorage   
const storage = mockLocalStorage()

// Wait for async operations
await waitForAsync()
```

## Tips & Tricks

✅ **Use semantic queries** - `getByRole()` is more accessible than `getByTestId()`

✅ **Test user behavior** - Don't test implementation details

✅ **Use screen object** - Prefer `screen.getByText()` over destructured `getByText()`

✅ **Mock external APIs** - Use `vi.mock()` for dependencies

✅ **Test error states** - Include tests for failures and edge cases

❌ **Avoid test IDs** - Use aria labels and roles instead

❌ **Don't test library internals** - Test what users see/do

❌ **Don't create long tests** - Keep tests focused and short

## Next Steps

1. **Add more tests** - Use the test files as templates
2. **Check coverage** - Run `npm run test:coverage`
3. **Watch mode development** - Run `npm test` while developing
4. **UI debugging** - Use `npm run test:ui` to visually debug

## Resources

- [Vitest Docs](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Example Tests](src/test/ExampleTests.test.jsx)

---

**Happy Testing!** 🧪
