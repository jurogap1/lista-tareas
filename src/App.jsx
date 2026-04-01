import { useState } from 'react'

const FILTROS = { TODAS: 'todas', PENDIENTES: 'pendientes', COMPLETADAS: 'completadas' }

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Comprar ingredientes para la cena', completada: false },
    { id: 2, texto: 'Llamar al médico', completada: true },
  ])
  const [nuevaTarea, setNuevaTarea] = useState('')
  const [filtro, setFiltro] = useState(FILTROS.TODAS)

  const agregarTarea = (e) => {
    e.preventDefault()
    const texto = nuevaTarea.trim()
    if (!texto) return
    setTareas([...tareas, { id: Date.now(), texto, completada: false }])
    setNuevaTarea('')
  }

  const toggleTarea = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)))

  const eliminarTarea = (id) => setTareas(tareas.filter((t) => t.id !== id))

  const eliminarCompletadas = () => setTareas(tareas.filter((t) => !t.completada))

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === FILTROS.PENDIENTES) return !t.completada
    if (filtro === FILTROS.COMPLETADAS) return t.completada
    return true
  })

  const pendientes = tareas.filter((t) => !t.completada).length
  const completadas = tareas.filter((t) => t.completada).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">

        {/* Encabezado */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-700 tracking-tight">Lista de Tareas</h1>
          <p className="text-slate-500 mt-2 text-sm">
            {pendientes} pendiente{pendientes !== 1 ? 's' : ''} · {completadas} completada{completadas !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Tarjeta */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Formulario */}
          <form onSubmit={agregarTarea} className="flex gap-2 p-4 border-b border-slate-100">
            <input
              type="text"
              value={nuevaTarea}
              onChange={(e) => setNuevaTarea(e.target.value)}
              placeholder="Añadir nueva tarea..."
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            />
            <button
              type="submit"
              disabled={!nuevaTarea.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
            >
              Agregar
            </button>
          </form>

          {/* Filtros */}
          <div className="flex border-b border-slate-100">
            {Object.values(FILTROS).map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                  filtro === f
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Lista */}
          <ul className="divide-y divide-slate-100">
            {tareasFiltradas.length === 0 && (
              <li className="py-12 text-center text-slate-400 text-sm">
                {filtro === FILTROS.COMPLETADAS
                  ? 'No hay tareas completadas'
                  : filtro === FILTROS.PENDIENTES
                  ? '¡Todo al día! No hay tareas pendientes'
                  : 'Agrega tu primera tarea arriba'}
              </li>
            )}
            {tareasFiltradas.map((tarea) => (
              <li
                key={tarea.id}
                className="flex items-center gap-3 px-4 py-3.5 group hover:bg-slate-50 transition-colors"
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTarea(tarea.id)}
                  aria-label={tarea.completada ? 'Marcar como pendiente' : 'Marcar como completada'}
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors cursor-pointer ${
                    tarea.completada
                      ? 'bg-emerald-500 border-emerald-500'
                      : 'border-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {tarea.completada && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>

                {/* Texto */}
                <span className={`flex-1 text-sm ${tarea.completada ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                  {tarea.texto}
                </span>

                {/* Eliminar */}
                <button
                  onClick={() => eliminarTarea(tarea.id)}
                  aria-label="Eliminar tarea"
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>

          {/* Pie */}
          {completadas > 0 && (
            <div className="px-4 py-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={eliminarCompletadas}
                className="text-xs text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                Eliminar completadas ({completadas})
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
