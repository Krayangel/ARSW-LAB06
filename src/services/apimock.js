/**
 * apimock.js
 * Servicio con datos en memoria para desarrollo/pruebas.
 * Implementa la misma interfaz que apiclient.js.
 */

const MOCK_DATA = [
  {
    author: 'john',
    name: 'houses',
    points: [
      { x: 10, y: 10 }, { x: 50, y: 10 }, { x: 50, y: 50 },
      { x: 10, y: 50 }, { x: 10, y: 10 }, { x: 30, y: 0 },
      { x: 50, y: 10 },
    ],
  },
  {
    author: 'john',
    name: 'trees',
    points: [
      { x: 100, y: 200 }, { x: 130, y: 140 }, { x: 160, y: 200 },
      { x: 130, y: 140 }, { x: 130, y: 80 },
    ],
  },
  {
    author: 'jane',
    name: 'star',
    points: [
      { x: 200, y: 50 }, { x: 220, y: 120 }, { x: 290, y: 120 },
      { x: 235, y: 165 }, { x: 255, y: 235 }, { x: 200, y: 190 },
      { x: 145, y: 235 }, { x: 165, y: 165 }, { x: 110, y: 120 },
      { x: 180, y: 120 }, { x: 200, y: 50 },
    ],
  },
  {
    author: 'jane',
    name: 'circle-approx',
    points: Array.from({ length: 13 }, (_, i) => ({
      x: Math.round(260 + 80 * Math.cos((i * Math.PI * 2) / 12)),
      y: Math.round(180 + 80 * Math.sin((i * Math.PI * 2) / 12)),
    })),
  },
]

// Simula latencia de red
const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms))

const apimock = {
  /** Retorna todos los blueprints */
  async getAll() {
    await delay()
    return [...MOCK_DATA]
  },

  /** Retorna blueprints de un autor */
  async getByAuthor(author) {
    await delay()
    const results = MOCK_DATA.filter((bp) => bp.author === author)
    if (!results.length) throw new Error(`No blueprints found for author: ${author}`)
    return results
  },

  /** Retorna un blueprint específico */
  async getByAuthorAndName(author, name) {
    await delay()
    const bp = MOCK_DATA.find((b) => b.author === author && b.name === name)
    if (!bp) throw new Error(`Blueprint not found: ${author}/${name}`)
    return { ...bp }
  },

  /** Crea un nuevo blueprint */
  async create(blueprint) {
    await delay()
    const existing = MOCK_DATA.findIndex(
      (b) => b.author === blueprint.author && b.name === blueprint.name,
    )
    if (existing !== -1) throw new Error('Blueprint already exists')
    MOCK_DATA.push({ ...blueprint })
    return { ...blueprint }
  },
}

export default apimock