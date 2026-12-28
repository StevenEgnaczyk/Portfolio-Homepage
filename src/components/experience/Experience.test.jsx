import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Experience from './Experience'

test('experience timeline opens only one accessible panel at a time', () => {
  render(<Experience />)
  const current = screen.getByRole('button', { name: /Associate Product Manager at Insurify/ })
  const vanguard = screen.getByRole('button', { name: /Data Analyst at Vanguard/ })
  expect(current.getAttribute('aria-expanded')).toBe('true')
  expect(vanguard.getAttribute('aria-expanded')).toBe('false')
  fireEvent.click(vanguard)
  expect(current.getAttribute('aria-expanded')).toBe('false')
  expect(vanguard.getAttribute('aria-expanded')).toBe('true')
  expect(screen.getByRole('link', { name: 'View Vanguard on LinkedIn' })).not.toBeNull()
  fireEvent.click(vanguard)
  expect(vanguard.getAttribute('aria-expanded')).toBe('false')
})
