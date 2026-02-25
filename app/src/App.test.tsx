import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('updates progress when a checklist item is completed', async () => {
    render(<App />)

    const firstCheckbox = screen.getAllByRole('checkbox')[0]
    await userEvent.click(firstCheckbox)

    expect(screen.getByText('1 / 7 complete')).toBeInTheDocument()
  })

  it('adds a custom checklist item', async () => {
    render(<App />)

    await userEvent.type(screen.getByLabelText('Add checklist item'), 'Follow up risks')
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(screen.getByDisplayValue('Follow up risks')).toBeInTheDocument()
  })

  it('starts next cycle and resets completion state', async () => {
    render(<App />)

    await userEvent.click(screen.getAllByRole('checkbox')[0])
    expect(screen.getByText('1 / 7 complete')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Start Next Cycle' }))

    expect(screen.getByText('0 / 7 complete')).toBeInTheDocument()
    expect(screen.getByText('Current')).toBeInTheDocument()
  })

  it('only removes an item when confirmation is accepted', async () => {
    render(<App />)

    expect(screen.getAllByRole('button', { name: 'Remove' })).toHaveLength(7)

    vi.spyOn(window, 'confirm').mockReturnValueOnce(false)
    await userEvent.click(screen.getAllByRole('button', { name: 'Remove' })[0])
    expect(screen.getAllByRole('button', { name: 'Remove' })).toHaveLength(7)

    await userEvent.click(screen.getAllByRole('button', { name: 'Remove' })[0])
    expect(screen.getAllByRole('button', { name: 'Remove' })).toHaveLength(6)
  })

  it('toggles theme and persists choice', async () => {
    render(<App />)

    expect(document.documentElement).toHaveAttribute('data-theme', 'light')

    await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem('rotating-leadership-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Toggle theme' })).toHaveTextContent('Light mode')
  })
})
