import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Pencil,
  Trash2,
  Download,
  Search,
  MapPin,
  Building2,
  RefreshCw,
  X,
  Filter,
  LoaderCircle,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'

import api, { errMsg } from '../services/api'
import useRefs from '../hooks/useRefs'
import { useAuth } from '../context/AuthContext'
import { ETATS, etatLabel } from '../utils/constants'

import './Infrastructures.css'

export default function Infrastructures() {
  const { isAdmin } = useAuth()
  const { categories, fokontany } = useRefs()

  const [flt, setFlt] = useState({
    q: '',
    category_id: '',
    fokontany_id: '',
    etat: ''
  })

  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [exporting, setExporting] = useState(false)

  const activeFilters = Object.values(flt).filter(Boolean).length

  const load = useCallback(async () => {
    setLoading(true)
    setErr('')

    try {
      const { data } = await api.get('/infrastructures', {
        params: flt
      })

      setRows(Array.isArray(data) ? data : [])
    } catch (e) {
      setErr(errMsg(e))
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [flt])

  useEffect(() => {
    load()
  }, [load])

  const updateFilter = (key) => (e) => {
    setFlt((prev) => ({
      ...prev,
      [key]: e.target.value
    }))
  }

  const resetFilters = () => {
    setFlt({
      q: '',
      category_id: '',
      fokontany_id: '',
      etat: ''
    })
  }

  const deleteInfrastructure = async (item) => {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer "${item.nom}" ? Cette action est définitive.`
    )

    if (!confirmed) return

    setDeletingId(item.id)
    setErr('')

    try {
      await api.delete(`/infrastructures/${item.id}`)
      await load()
    } catch (e) {
      setErr(errMsg(e))
    } finally {
      setDeletingId(null)
    }
  }

  const exportCsv = async () => {
    setExporting(true)
    setErr('')

    try {
      const { data } = await api.get(
        '/infrastructures/export/csv',
        {
          params: flt,
          responseType: 'blob'
        }
      )

      const url = URL.createObjectURL(data)
      const a = document.createElement('a')

      a.href = url
      a.download = 'infrastructures.csv'
      document.body.appendChild(a)
      a.click()
      a.remove()

      URL.revokeObjectURL(url)
    } catch (e) {
      setErr(errMsg(e))
    } finally {
      setExporting(false)
    }
  }

  const formatCoordinate = (value) => {
    const number = Number(value)

    return Number.isFinite(number)
      ? number.toFixed(5)
      : '—'
  }

  const getEtatClass = (etat) => {
    const value = String(etat || '').toLowerCase()

    if (value === 'bon') return 'etat-bon'
    if (value === 'moyen') return 'etat-moyen'
    if (value === 'mauvais') return 'etat-mauvais'

    return 'etat-default'
  }

  return (
    <div className="infra-page">

      {/* HEADER */}
      <div className="infra-header">

        <div className="infra-heading">
          <div className="infra-heading-icon">
            <Building2 size={25} />
          </div>

          <div>
            <h1>Gestion des infrastructures</h1>
            <p>
              Consultez, recherchez et gérez les infrastructures
              publiques de la Commune Urbaine de Toamasina.
            </p>
          </div>
        </div>

        <div className="infra-header-actions">

          <button
            className="infra-btn infra-btn-export"
            onClick={exportCsv}
            disabled={exporting}
          >
            {exporting
              ? <LoaderCircle size={17} className="infra-spin" />
              : <Download size={17} />
            }

            {exporting ? 'Export en cours...' : 'Exporter CSV'}
          </button>

          {isAdmin && (
            <Link
              to="/infrastructures/nouvelle"
              className="infra-btn infra-btn-primary"
            >
              <Plus size={18} />
              Ajouter
            </Link>
          )}

        </div>
      </div>

      {/* INDICATEURS */}
      <div className="infra-summary">

        <div className="infra-summary-card">
          <div className="infra-summary-icon blue">
            <Building2 size={21} />
          </div>

          <div>
            <span>Résultats affichés</span>
            <strong>{loading ? '...' : rows.length}</strong>
          </div>
        </div>

        <div className="infra-summary-card">
          <div className="infra-summary-icon violet">
            <Filter size={21} />
          </div>

          <div>
            <span>Filtres actifs</span>
            <strong>{activeFilters}</strong>
          </div>
        </div>

        <div className="infra-summary-card">
          <div className="infra-summary-icon green">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Statut</span>
            <strong className="infra-status-text">
              {loading ? 'Chargement' : err ? 'Erreur' : 'Connecté'}
            </strong>
          </div>
        </div>

      </div>

      {/* FILTRES */}
      <section className="infra-panel">

        <div className="infra-panel-header">
          <div>
            <h2>
              <Filter size={18} />
              Recherche et filtrage
            </h2>

            <p>Affinez la liste selon vos critères.</p>
          </div>

          {activeFilters > 0 && (
            <button
              className="infra-reset-btn"
              onClick={resetFilters}
            >
              <X size={15} />
              Réinitialiser
            </button>
          )}
        </div>

        <div className="infra-filters">

          <div className="infra-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Rechercher une infrastructure..."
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
            className="infra-select"
            value={flt.category_id}
            onChange={updateFilter('category_id')}
          >
            <option value="">Toutes les catégories</option>

            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>

          <select
            className="infra-select"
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
            className="infra-select"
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
      </section>

      {/* ERREUR */}
      {err && (
        <div className="infra-error">
          <AlertCircle size={19} />
          <span>{err}</span>

          <button onClick={load}>
            Réessayer
          </button>
        </div>
      )}

      {/* TABLEAU */}
      <section className="infra-panel infra-table-panel">

        <div className="infra-panel-header">
          <div>
            <h2>
              <Building2 size={19} />
              Liste des infrastructures
            </h2>

            <p>
              {loading
                ? 'Récupération des données...'
                : `${rows.length} résultat(s) trouvé(s)`
              }
            </p>
          </div>

          <button
            className="infra-refresh-btn"
            onClick={load}
            disabled={loading}
            title="Actualiser"
          >
            <RefreshCw
              size={17}
              className={loading ? 'infra-spin' : ''}
            />
          </button>
        </div>

        <div className="infra-table-wrapper">

          <table className="infra-table">

            <thead>
              <tr>
                <th>Infrastructure</th>
                <th>Catégorie</th>
                <th>Type</th>
                <th>Fokontany</th>
                <th>État</th>
                <th>Coordonnées GPS</th>
                {isAdmin && <th className="text-end">Actions</th>}
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 7 : 6}
                    className="infra-empty"
                  >
                    <LoaderCircle
                      size={27}
                      className="infra-spin"
                    />
                    <span>Chargement des infrastructures...</span>
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 7 : 6}
                    className="infra-empty"
                  >
                    <div className="infra-empty-icon">
                      <Building2 size={30} />
                    </div>

                    <strong>Aucune infrastructure trouvée</strong>

                    <span>
                      Essayez de modifier vos critères de recherche.
                    </span>

                    {activeFilters > 0 && (
                      <button
                        className="infra-reset-btn"
                        onClick={resetFilters}
                      >
                        Réinitialiser les filtres
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id}>

                    <td>
                      <div className="infra-name-cell">
                        <div className="infra-row-icon">
                          <Building2 size={18} />
                        </div>

                        <strong>{r.nom}</strong>
                      </div>
                    </td>

                    <td>
                      <span className="infra-category">
                        {r.categorie || '—'}
                      </span>
                    </td>

                    <td>{r.type || '—'}</td>

                    <td>
                      <div className="infra-location">
                        <MapPin size={15} />
                        {r.fokontany || 'Non renseigné'}
                      </div>
                    </td>

                    <td>
                      <span className={`infra-etat ${getEtatClass(r.etat)}`}>
                        <span className="infra-etat-dot" />
                        {etatLabel(r.etat)}
                      </span>
                    </td>

                    <td>
                      <div className="infra-coordinates">
                        <span>
                          {formatCoordinate(r.latitude)}
                        </span>
                        <span>
                          {formatCoordinate(r.longitude)}
                        </span>
                      </div>
                    </td>

                    {isAdmin && (
                      <td>
                        <div className="infra-actions">

                          <Link
                            to={`/infrastructures/${r.id}/modifier`}
                            className="infra-action-btn edit"
                            title="Modifier"
                            aria-label={`Modifier ${r.nom}`}
                          >
                            <Pencil size={16} />
                          </Link>

                          <button
                            className="infra-action-btn delete"
                            title="Supprimer"
                            aria-label={`Supprimer ${r.nom}`}
                            disabled={deletingId === r.id}
                            onClick={() => deleteInfrastructure(r)}
                          >
                            {deletingId === r.id
                              ? <LoaderCircle size={16} className="infra-spin" />
                              : <Trash2 size={16} />
                            }
                          </button>

                        </div>
                      </td>
                    )}

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        <div className="infra-table-footer">
          <span>
            {loading
              ? 'Chargement...'
              : `Affichage de ${rows.length} infrastructure(s)`
            }
          </span>

          <span className="infra-footer-indicator">
            <span />
            Données de la base de données
          </span>
        </div>

      </section>

    </div>
  )
}