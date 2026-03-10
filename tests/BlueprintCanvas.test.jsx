import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BlueprintCanvas from '../src/components/BlueprintCanvas.jsx'

describe('BlueprintCanvas', () => {
  it('renders the canvas element', () => {
    render(<BlueprintCanvas />)
    expect(screen.getByTestId('blueprint-canvas')).toBeInTheDocument()
  })

  it('has correct default dimensions 520x360', () => {
    render(<BlueprintCanvas />)
    const canvas = screen.getByTestId('blueprint-canvas')
    expect(canvas).toHaveAttribute('width', '520')
    expect(canvas).toHaveAttribute('height', '360')
  })

  it('accepts custom dimensions', () => {
    render(<BlueprintCanvas width={800} height={600} />)
    const canvas = screen.getByTestId('blueprint-canvas')
    expect(canvas).toHaveAttribute('width', '800')
    expect(canvas).toHaveAttribute('height', '600')
  })

  it('renders with empty points without crashing', () => {
    expect(() => render(<BlueprintCanvas points={[]} />)).not.toThrow()
  })

  it('renders with multiple points without crashing', () => {
    const pts = [{ x: 10, y: 10 }, { x: 50, y: 80 }, { x: 100, y: 30 }]
    expect(() => render(<BlueprintCanvas points={pts} />)).not.toThrow()
  })
})