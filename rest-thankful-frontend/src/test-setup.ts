// Adds helpful checks such as toBeInTheDocument() to unit tests.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Clears the rendered page after each test so tests don't affect each other.
afterEach(cleanup)
