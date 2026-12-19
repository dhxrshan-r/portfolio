import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('portfolio app', () => {
  it('introduces Dharshan and exposes primary actions', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /dharshan r/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '#projects')
  })
})
