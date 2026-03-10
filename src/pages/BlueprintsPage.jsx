import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchByAuthor,
  fetchBlueprint,
} from '../features/blueprints/blueprintsSlice.js'
import BlueprintCanvas from '../components/BlueprintCanvas.jsx'
import BlueprintForm from '../components/BlueprintForm.jsx'
import { createBlueprint } from '../features/blueprints/blueprintsSlice.js'

export default function BlueprintsPage() {
  const dispatch = useDispatch()
  const { byAuthor, current, status, error } = useSelector((s) => s.blueprints)
  const [authorInput, setAuthorInput]     = useState('')
  const [selectedAuthor, setSelectedAuthor] = useState('')
  const [showForm, setShowForm]           = useState(false)

  const items = byAuthor[selectedAuthor] || []

  const totalPoints = useMemo(
    () => items.reduce((acc, bp) => acc + (bp.points?.length || 0), 0),
    [items],
  )

  const getBlueprints = () => {
    if (!authorInput.trim()) return
    setSelectedAuthor(authorInput.trim())
    dispatch(fetchByAuthor(authorInput.trim()))
  }

  const openBlueprint = (bp) => {
    dispatch(fetchBlueprint({ author: bp.author, name: bp.name }))
  }

  const handleCreate = (blueprint) => {
    dispatch(createBlueprint(blueprint)).then(() => {
      // Refresca la lista del autor si ya estaba cargada
      if (blueprint.author === selectedAuthor) {
        dispatch(fetchByAuthor(selectedAuthor))
      }
      setShowForm(false)
    })
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1.1fr 1.4fr', gap: 24 }}>
      {/* ── Columna izquierda ── */}
      <section className="grid" style={{ gap: 16 }}>
        {/* Buscador */}
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Blueprints</h2>
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              className="input"
              placeholder="Author name"
              value={authorInput}
              onChange={(e) => setAuthorInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && getBlueprints()}
            />
            <button className="btn primary" onClick={getBlueprints}>
              Get blueprints
            </button>
          </div>
        </div>

        {/* Resultados */}
        <div className="card">
          <h3 style={{ marginTop: 0 }}>
            {selectedAuthor ? `${selectedAuthor}'s blueprints` : 'Results'}
          </h3>

          {status === 'loading' && (
            <p style={{ color: '#94a3b8' }}>⏳ Loading…</p>
          )}

          {status === 'failed' && error && (
            <div style={{ color: '#f87171', marginBottom: 12 }}>
              ⚠️ {error}
              <button
                className="btn"
                style={{ marginLeft: 12 }}
                onClick={() => dispatch(fetchByAuthor(selectedAuthor))}
              >
                Retry
              </button>
            </div>
          )}

          {!items.length && status !== 'loading' && !error && (
            <p style={{ color: '#64748b' }}>No results.</p>
          )}

          {!!items.length && (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={thStyle}>Blueprint name</th>
                    <th style={{ ...thStyle, textAlign: 'right' }}>Points</th>
                    <th style={thStyle}></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((bp) => (
                    <tr
                      key={bp.name}
                      style={{
                        background: current?.name === bp.name ? '#1e293b' : 'transparent',
                      }}
                    >
                      <td style={tdStyle}>{bp.name}</td>
                      <td style={{ ...tdStyle, textAlign: 'right' }}>
                        {bp.points?.length || 0}
                      </td>
                      <td style={tdStyle}>
                        <button className="btn" onClick={() => openBlueprint(bp)}>
                          Open
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ marginTop: 12, fontWeight: 700 }}>
                Total user points: {totalPoints}
              </p>
            </div>
          )}
        </div>

        {/* Formulario de creación */}
        <div>
          <button
            className="btn primary"
            onClick={() => setShowForm((v) => !v)}
            style={{ width: '100%' }}
          >
            {showForm ? '✕ Cancel' : '+ New Blueprint'}
          </button>
          {showForm && (
            <div style={{ marginTop: 12 }}>
              <BlueprintForm onSubmit={handleCreate} />
            </div>
          )}
        </div>
      </section>

      {/* ── Columna derecha: Canvas ── */}
      <section className="card">
        <h3 style={{ marginTop: 0 }}>
          Current blueprint:{' '}
          <span style={{ color: '#93c5fd' }}>{current?.name || '—'}</span>
        </h3>
        {current && (
          <p style={{ margin: '0 0 12px', color: '#94a3b8', fontSize: '0.9rem' }}>
            Author: <strong style={{ color: '#e2e8f0' }}>{current.author}</strong>
            &nbsp;·&nbsp;
            Points: <strong style={{ color: '#e2e8f0' }}>{current.points?.length || 0}</strong>
          </p>
        )}
        <BlueprintCanvas points={current?.points || []} width={520} height={360} />
      </section>
    </div>
  )
}

// ── Estilos de tabla inline ───────────────────────────────────────────────────
const thStyle = {
  textAlign: 'left',
  padding: '8px 10px',
  borderBottom: '1px solid #334155',
  color: '#94a3b8',
  fontWeight: 600,
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
}
const tdStyle = {
  padding: '8px 10px',
  borderBottom: '1px solid #1f2937',
}