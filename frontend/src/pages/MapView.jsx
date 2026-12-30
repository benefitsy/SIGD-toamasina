
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  MapPin,
  Search,
  Filter,
  Layers3,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  Building2,
  X
} from 'lucide-react'

import api, { errMsg } from '../services/api'
import useRefs from '../hooks/useRefs'
import InfraMap from '../components/InfraMap'
import { ETATS, catColor } from '../utils/constants'

import './MapView.css'

export default function MapView() {
  const { categories, fokontany } = useRefs()

  const [flt, setFlt] = useState({
    q: '',
    fokontany_id: '',
    etat: ''
  })

  const [items, setItems] = useState([])
  const [hidden, setHidden] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setErr('')

    try {
      const { data } = await api.get('/infrastructures', {
        params: flt
      })

      setItems(Array.isArray(data) ? data : [])
    } catch (e) {
      setErr(errMsg(e))
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [flt])

  useEffect(() => {
    load()
  }, [load])

  const shown = useMemo(
    () => items.filter(
      (item) => !hidden.includes(item.category_id)
    ),
    [items, hidden]
  )

  const updateFilter = (key) => (e) => {
    setFlt((prev) => ({
      ...prev,
      [key]: e.target.value
    }))
  }

  const toggle = (id) => {
    setHidden((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    )
  }

  const resetFilters = () => {
    setFlt({
      q: '',
      fokontany_id: '',
      etat: ''
    })

    setHidden([])
  }

  const activeFilters = Object.values(flt).filter(Boolean).length

  return (
    <div className="gis-map-page">

      {/* HEADER */}
      <div className="gis-map-header">

        <div className="gis-map-heading">

          <div className="gis-map-heading-icon">
            <MapPin size={25} />
          </div>

          <div>
            <h1>Carte interactive</h1>
            <p>
              Visualisation géographique des infrastructures publiques
              de la Commune Urbaine de Toamasina.
            </p>
          </div>

        </div>

        <button
          className="gis-map-refresh"
          onClick={load}
          disabled={loading}
        >
          <RefreshCw
            size={17}
            className={loading ? 'gis-map-spin' : ''}
          />
          Actualiser
        </button>

      </div>

      {/* INDICATEURS */}
      <div className="gis-map-stats">

        <div className="gis-map-stat-card">
          <div className="gis-map-stat-icon blue">
            <Building2 size={21} />
          </div>

          <div>
            <span>Total des infrastructures</span>
            <strong>{loading ? '...' : items.length}</strong>
          </div>
        </div>

        <div className="gis-map-stat-card">
          <div className="gis-map-stat-icon green">
            <MapPin size={21} />
          </div>

          <div>
            <span>Infrastructures affichées</span>
            <strong>{loading ? '...' : shown.length}</strong>
          </div>
        </div>

        <div className="gis-map-stat-card">
          <div className="gis-map-stat-icon violet">
            <Layers3 size={21} />
          </div>

          <div>
            <span>Catégories disponibles</span>
            <strong>{categories.length}</strong>
          </div>
        </div>

      </div>

      {/* FILTRES */}
      <section className="gis-map-panel">

        <div className="gis-map-panel-header">
          <div>
            <h2>
              <Filter size={18} />
              Recherche et filtrage
            </h2>

            <p>
              Filtrez les infrastructures à afficher sur la carte.
            </p>
          </div>

          {(activeFilters > 0 || hidden.length > 0) && (
            <button
              className="gis-map-reset"
              onClick={resetFilters}
            >
              <X size={15} />
              Réinitialiser
            </button>
          )}
        </div>

        <div className="gis-map-filters">

          <div className="gis-map-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Rechercher par nom..."
              value={flt.q}
              onChange={updateFilter('q')}
            />

            {flt.q && (
              <button
                onClick={() => setFlt((prev) => ({
                  ...prev,
                  q: ''
                }))}
                aria-label="Effacer la recherche"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <select
            className="gis-map-select"
            value={flt.fokontany_id}
            onChange={updateFilter('fokontany_id')}
          >
            <option value="">Tous les fokontany</option>

            {fokontany.map((f) => (
              <option key={f.id} value={f.id}>
                {f.nom}
              </option>
            ))}
          </select>

          <select
            className="gis-map-select"
            value={flt.etat}
            onChange={updateFilter('etat')}
          >
            <option value="">Tous les états</option>

            {ETATS.map((e) => (
              <option key={e.v} value={e.v}>
                {e.l}
              </option>
            ))}
          </select>

        </div>

        {/* LEGENDES */}
        <div className="gis-map-legend">

          <div className="gis-map-legend-title">
            <Layers3 size={17} />
            <span>Catégories d'infrastructures</span>
          </div>

          <div className="gis-map-categories">

            {categories.map((c) => {
              const visible = !hidden.includes(c.id)

              return (
                <label
                  key={c.id}
                  className={`gis-map-category ${visible ? 'active' : 'inactive'}`}
                >
                  <input
                    type="checkbox"
                    checked={visible}
                    onChange={() => toggle(c.id)}
                  />

                  <span
                    className="gis-map-category-dot"
                    style={{ background: catColor(c.id) }}
                  />

                  <span>{c.nom}</span>
                </label>
              )
            })}

          </div>

        </div>

      </section>

      {/* ERREUR */}
      {err && (
        <div className="gis-map-error">
          <AlertCircle size={19} />
          <span>{err}</span>

          <button onClick={load}>
            Réessayer
          </button>
        </div>
      )}

      {/* CARTE */}
      <section className="gis-map-panel gis-map-container">

        <div className="gis-map-panel-header">

          <div>
            <h2>
              <MapPin size={19} />
              Localisation géographique
            </h2>

            <p>
              Explorez les infrastructures sur la carte de Toamasina.
            </p>
          </div>

          <span className="gis-map-count">
            {shown.length} affichée(s)
          </span>

        </div>

        <div className="gis-map-content">

          {loading ? (
            <div className="gis-map-loading">
              <LoaderCircle size={30} className="gis-map-spin" />
              <span>Chargement des infrastructures...</span>
            </div>
          ) : (
            <InfraMap
              items={shown}
              height="70vh"
            />
          )}

        </div>

        <div className="gis-map-footer">
          <span>
            <span className="gis-map-online-dot" />
            Carte interactive
          </span>

          <span>
            Fond cartographique : © OpenStreetMap contributors
          </span>
        </div>

      </section>

    </div>
  )
}
