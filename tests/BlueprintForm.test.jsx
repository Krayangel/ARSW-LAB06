import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import BlueprintForm from '../src/components/BlueprintForm.jsx'

describe('BlueprintForm', () => {
  it('renders author, name fields and submit button', () => {
    render(<BlueprintForm onSubmit={() => {}} />)
    expect(screen.getByPlaceholderText('juan.perez')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('mi-dibujo')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /guardar/i })).toBeInTheDocument()
  })

  it('calls onSubmit with correct data when form is valid', () => {
    const onSubmit = vi.fn()
    render(<BlueprintForm onSubmit={onSubmit} />)

    fireEvent.change(screen.getByPlaceholderText('juan.perez'), {
      target: { value: 'testAuthor' },
    })
    fireEvent.change(screen.getByPlaceholderText('mi-dibujo'), {
      target: { value: 'testName' },
    })

    fireEvent.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        author: 'testAuthor',
        name: 'testName',
        points: expect.any(Array),
      }),
    )
  })

  it('does not call onSubmit when JSON is invalid', () => {
    const onSubmit = vi.fn()
    vi.spyOn(window, 'alert').mockImplementation(() => {})
    render(<BlueprintForm onSubmit={onSubmit} />)

    fireEvent.change(document.querySelector('textarea'), {
      target: { value: 'INVALID_JSON' },
    })
    fireEvent.click(screen.getByRole('button', { name: /guardar/i }))

    expect(onSubmit).not.toHaveBeenCalled()
  })
})