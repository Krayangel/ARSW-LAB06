import { describe, it, expect } from 'vitest'
import reducer, {
  fetchAuthors,
  fetchByAuthor,
  fetchBlueprint,
  clearCurrent,
} from '../src/features/blueprints/blueprintsSlice.js'

const initial = {
  authors: [], byAuthor: {}, current: null, status: 'idle', error: null,
}

describe('blueprintsSlice', () => {
  it('returns initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual(initial)
  })

  it('clearCurrent sets current to null', () => {
    const state = { ...initial, current: { author: 'a', name: 'b', points: [] } }
    expect(reducer(state, clearCurrent()).current).toBeNull()
  })

  it('fetchAuthors.pending → status loading', () => {
    const s = reducer(initial, fetchAuthors.pending())
    expect(s.status).toBe('loading')
    expect(s.error).toBeNull()
  })

  it('fetchAuthors.fulfilled → stores authors', () => {
    const s = reducer(initial, fetchAuthors.fulfilled(['john', 'jane']))
    expect(s.status).toBe('succeeded')
    expect(s.authors).toEqual(['john', 'jane'])
  })

  it('fetchAuthors.rejected → stores error', () => {
    const s = reducer(initial, fetchAuthors.rejected(null, '', undefined, 'Network error'))
    expect(s.status).toBe('failed')
    expect(s.error).toBe('Network error')
  })

  it('fetchByAuthor.fulfilled → stores items by author', () => {
    const items = [{ author: 'john', name: 'house', points: [] }]
    const s = reducer(initial, fetchByAuthor.fulfilled({ author: 'john', items }))
    expect(s.byAuthor['john']).toEqual(items)
    expect(s.status).toBe('succeeded')
  })

  it('fetchBlueprint.fulfilled → sets current', () => {
    const bp = { author: 'john', name: 'house', points: [{ x: 1, y: 2 }] }
    const s = reducer(initial, fetchBlueprint.fulfilled(bp))
    expect(s.current).toEqual(bp)
  })
})