import '@testing-library/jest-dom'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Projects from './Projects'

const resizeTo = (width) => {
  window.innerWidth = width
  fireEvent(window, new Event('resize'))
}

const originalWidth = window.innerWidth

afterEach(() => {
  window.innerWidth = originalWidth
})

test('keeps the last page valid when the viewport changes from mobile to desktop', () => {
  resizeTo(390)
  render(<Projects />)

  const pages = screen.getByRole('navigation', { name: 'Project pages' })
  const next = within(pages).getByRole('button', { name: 'Next' })
  fireEvent.click(next)
  fireEvent.click(next)
  expect(within(pages).getByText('3 / 3')).toBeInTheDocument()

  resizeTo(1280)
  expect(within(pages).getByText('2 / 2')).toBeInTheDocument()
  expect(screen.getAllByRole('article').length).toBeGreaterThan(0)
  expect(next).toBeDisabled()
})

test('filters by category and resets the page', () => {
  resizeTo(390)
  render(<Projects />)
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Project pages' })).getByRole('button', { name: 'Next' }))

  const filters = screen.getByRole('group', { name: 'Project categories' })
  const ml = within(filters).getByRole('button', { name: 'ML' })
  fireEvent.click(ml)
  expect(ml).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByRole('heading', { name: 'Spotify Genie' })).toBeInTheDocument()
})

test('lets the carousel recover from broken images and supports arrow keys', () => {
  render(<Projects />)
  fireEvent.click(screen.getByRole('button', { name: 'ML' }))
  const carousel = screen.getByRole('group', { name: 'Spotify Genie screenshots' })
  const next = within(carousel).getByRole('button', { name: 'Next image' })
  const prev = within(carousel).getByRole('button', { name: 'Previous image' })

  expect(within(carousel).getByText('1 / 3')).toBeInTheDocument()
  fireEvent.error(within(carousel).getByRole('img'))
  expect(within(carousel).getByText('Screenshot unavailable')).toBeInTheDocument()
  fireEvent.click(next)
  expect(within(carousel).getByText('2 / 3')).toBeInTheDocument()
  expect(within(carousel).getByRole('img')).toBeInTheDocument()
  fireEvent.keyDown(next, { key: 'ArrowRight' })
  expect(within(carousel).getByText('3 / 3')).toBeInTheDocument()
  fireEvent.keyDown(prev, { key: 'ArrowLeft' })
  expect(within(carousel).getByText('2 / 3')).toBeInTheDocument()
  fireEvent.click(prev)
  expect(within(carousel).getByText('Screenshot unavailable')).toBeInTheDocument()
  fireEvent.click(prev)
  expect(within(carousel).getByText('3 / 3')).toBeInTheDocument()
})

test('keeps Daily Conquest first with a public play link and portfolio repository', () => {
  resizeTo(390)
  render(<Projects />)
  const card = screen.getAllByRole('article')[0]
  expect(within(card).getByRole('heading', { name: 'Daily Conquest' })).toBeInTheDocument()
  expect(within(card).getByRole('link', { name: 'Play today’s battle' })).toHaveAttribute(
    'href', 'https://aurora-daily-battle-15.chippernova10.chatgpt.site/'
  )
  expect(screen.getByRole('heading', { name: 'Side Projects' })).toBeInTheDocument()
  expect(within(card).getByRole('link', { name: 'Portfolio GitHub' })).toHaveAttribute(
    'href', 'https://github.com/StevenEgnaczyk/Portfolio-Homepage'
  )
  expect(within(card).queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument()
  expect(within(card).getByRole('img')).toHaveAttribute('alt', expect.stringContaining('Greenleaf battle'))
  fireEvent.click(within(card).getByRole('button', { name: 'Next image' }))
  expect(within(card).getByRole('img')).toHaveAttribute('alt', expect.stringContaining('three banners'))
  fireEvent.click(screen.getByRole('button', { name: 'Software' }))
  expect(screen.getByRole('heading', { name: 'Daily Conquest' })).toBeInTheDocument()
})

test('shows completion dates for Infinigrams and DataBaseD', () => {
  resizeTo(1280)
  render(<Projects />)
  for (const [name, dates] of [['Infinigrams', 'Feb 2025 – Dec 2026'], ['DataBaseD', 'Oct 2024 – Feb 2025']]) {
    const card = screen.getByRole('heading', { name }).closest('article')
    expect(within(card).getByText(dates)).toBeInTheDocument()
  }
})
