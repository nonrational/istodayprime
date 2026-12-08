import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { expect, test } from 'vitest'
import App from './App'

test('answers for the local time zone from the domain root', () => {
  window.history.pushState({}, '', '/')
  render(<App />)

  const { timeZone } = Intl.DateTimeFormat().resolvedOptions()
  expect(window.location.pathname).toBe(`/${timeZone}`)
  expect(screen.getByRole('heading')).toHaveTextContent(/^(Yup|Nope)\.$/)
})
