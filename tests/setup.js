import '@testing-library/jest-dom'

// Mock HTMLCanvasElement.getContext para jsdom
// (jsdom no implementa canvas 2D)
HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
  clearRect:    vi.fn(),
  fillRect:     vi.fn(),
  fillStyle:    '',
  strokeStyle:  '',
  lineWidth:    1,
  beginPath:    vi.fn(),
  moveTo:       vi.fn(),
  lineTo:       vi.fn(),
  arc:          vi.fn(),
  fill:         vi.fn(),
  stroke:       vi.fn(),
}))