import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Nav from './Nav'

test('mobile disclosure exposes controlled links and closes on Escape', () => {
  render(<Nav />)
  const toggle = screen.getByRole('button', { name: 'Open menu' })
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(document.getElementById(toggle.getAttribute('aria-controls'))).not.toBeNull()
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-expanded')).toBe('true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(document.activeElement).toBe(toggle)
})

test('navigation link closes the menu and skip link targets the main landmark', () => {
  render(<Nav />)
  const toggle = screen.getByRole('button', { name: 'Open menu' })
  fireEvent.click(toggle)
  fireEvent.click(screen.getByText('Projects'))
  expect(toggle.getAttribute('aria-expanded')).toBe('false')
  expect(screen.getByText('Skip to main content').getAttribute('href')).toBe('#main-content')
  expect(document.body.style.overflow).toBe('')
})
