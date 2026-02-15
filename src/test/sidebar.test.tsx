import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Sidebar } from '@/components/layout/sidebar'

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}))

describe('Sidebar', () => {
  it('renders navigation links', () => {
    render(<Sidebar />)
    expect(screen.getByText(/dashboard/i)).toBeDefined()
    expect(screen.getByText(/surveys/i)).toBeDefined()
    expect(screen.getByText(/lpj reports/i)).toBeDefined()
  })
})
