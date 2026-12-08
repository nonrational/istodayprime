import { cleanup, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach, expect, test } from 'vitest'
import App from './App'

test('answers for the local time zone from the domain root', () => {
  window.history.pushState({}, '', '/')
  render(<App />)

  const { timeZone } = Intl.DateTimeFormat().resolvedOptions()
  expect(window.location.pathname).toBe(`/${timeZone}`)
  expect(screen.getByRole('heading')).toHaveTextContent(/^(Yup|Nope)\.$/)
})

afterEach(cleanup)

test.each(['America/Argentina/Salta', 'UTC'])('answers for %s', (zone) => {
  window.history.pushState({}, '', `/${zone}`)
  render(<App />)

  expect(window.location.pathname).toBe(`/${zone}`)
  expect(screen.getByRole('heading')).toHaveTextContent(/^(Yup|Nope)\.$/)
})
