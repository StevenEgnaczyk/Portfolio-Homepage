import '@testing-library/jest-dom'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Projects from './Projects'

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', '') }
  HTMLDialogElement.prototype.close = function () { fireEvent(this, new Event('close')) }
})

test('shows all twelve projects without paging and closes the detail view', () => {
  render(<Projects />)
  expect(screen.getAllByRole('article')).toHaveLength(12)
  fireEvent.click(screen.getByRole('button', { name: 'LockedIn' }))
  expect(screen.getByRole('dialog', { name: 'LockedIn' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /Close/ }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('filters the gallery by category', () => {
  render(<Projects />)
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
  fireEvent.click(screen.getByRole('button', { name: 'Spotify Genie' }))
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
  render(<Projects />)
  fireEvent.click(within(screen.getAllByRole('article')[0]).getByRole('button', { name: 'Daily Conquest' }))
  const card = screen.getByRole('dialog')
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
  fireEvent.click(screen.getByRole('button', { name: /Close/ }))
  fireEvent.click(screen.getByRole('button', { name: 'Software' }))
  expect(screen.getByRole('heading', { name: 'Daily Conquest' })).toBeInTheDocument()
})

test('uses original project dates before maintenance', () => {
  render(<Projects />)
  for (const [name, dates] of [['Infinigrams', 'Feb 2025'], ['DataBaseD', 'Oct 2024 – Nov 2024'], ['NBA Stats API', 'Aug 2024 – Sep 2024']]) {
    const card = screen.getByRole('heading', { name }).closest('article')
    expect(within(card).getByText(dates)).toBeInTheDocument()
  }
})

test.each(['Family Tree', 'Style Bot'])('%s keeps private data and links out of the gallery', (name) => {
  render(<Projects />)
  fireEvent.click(screen.getByRole('button', { name }))
  const panel = within(screen.getByRole('dialog', { name }))
  expect(panel.queryByRole('link')).not.toBeInTheDocument()
  for (let i = 0; i < 2; i++) {
    if (name === 'Family Tree') expect(panel.getByRole('img')).toHaveAccessibleName(/fictional/i)
    fireEvent.click(panel.getByRole('button', { name: 'Next image' }))
  }
  expect(panel.getByText('1 / 2')).toBeInTheDocument()
})
