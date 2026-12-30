
import { useCallback, useEffect, useState } from 'react'
import {
  Layers3,
  MapPin,
  Plus,
  Trash2,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  FolderOpen,
  X
} from 'lucide-react'

import api, { errMsg } from '../services/api'
import './Referentiels.css'

function Section({ title, path, hint, type }) {
  const [rows, setRows] = useState([])
  const [nom, setNom] = useState('')
  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const isCategory = type === 'category'
  const Icon = isCategory ? Layers3 : MapPin

  const load = useCallback(async () => {
    setLoading(true)
    setErr('')

    try {
      const { data } = await api.get(path)
      setRows(Array.isArray(data) ? data : [])
    } catch (e) {
      setErr(errMsg(e))
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [path])

  useEffect(() => {
    load()
  }, [load])

  const add = async (e) => {
    e.preventDefault()

    const cleanName = nom.trim()
    if (!cleanName) return

    setErr('')
    setSuccess('')
    setSaving(true)

    try {
      await api.post(path, { nom: cleanName })
      setNom('')
      setSuccess(`${title.slice(0, -1)} ajouté(e) avec succès.`)
      await load()
    } catch (e) {
      setErr(errMsg(e))
    } finally {
      setSaving(false)
    }
  }

  const del = async (item) => {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer « ${item.nom} » ?`
    )

    if (!confirmed) return

    setErr('')
    setSuccess('')
    setDeletingId(item.id)

    try {
      await api.delete(`${path}/${item.id}`)
      setSuccess(`« ${item.nom} » supprimé(e) avec succès.`)
      await load()
    } catch (e) {
      setErr(errMsg(e))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="ref-section">

      {/* SECTION HEADER */}
      <div className="ref-section-header">

        <div className={`ref-section-icon ${isCategory ? 'category' : 'fokontany'}`}>
          <Icon size={23} />
        </div>

        <div className="ref-section-title">
          <h2>{title}</h2>
          <p>{hint}</p>
        </div>

        <button
          className="ref-refresh-btn"
          onClick={load}
          disabled={loading}
          title="Actualiser"
        >
          <RefreshCw
            size={16}
            className={loading ? 'ref-spin' : ''}
          />
        </button>

      </div>

      {/* SUMMARY */}
      <div className="ref-section-summary">
        <div className="ref-summary-icon">
          <FolderOpen size={18} />
        </div>

        <div>
          <span>Éléments enregistrés</span>
          <strong>{loading ? '...' : rows.length}</strong>
        </div>
      </div>

      {/* FORM */}
      <form className="ref-add-form" onSubmit={add}>

        <label htmlFor={`ref-${type}`}>
          Ajouter un nouvel élément
        </label>

        <div className="ref-input-group">

          <div className="ref-input-wrapper">
            <Icon size={17} />

            <input
              id={`ref-${type}`}
              type="text"
              placeholder={isCategory ? 'Nom de la catégorie...' : 'Nom du fokontany...'}
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              maxLength={150}
              required
            />

            {nom && (
              <button
                type="button"
                className="ref-clear-btn"
                onClick={() => setNom('')}
                aria-label="Effacer"
              >
                <X size={15} />
              </button>
            )}

          </div>

          <button
            type="submit"
            className="ref-add-btn"
            disabled={saving || !nom.trim()}
          >
            {saving
              ? <LoaderCircle size={17} className="ref-spin" />
              : <Plus size={17} />
            }

            Ajouter
          </button>

        </div>

      </form>

      {/* FEEDBACK */}
      {err && (
        <div className="ref-message error">
          <AlertCircle size={17} />
          <span>{err}</span>
        </div>
      )}

      {success && (
        <div className="ref-message success">
          <CheckCircle2 size={17} />
          <span>{success}</span>

          <button
            onClick={() => setSuccess('')}
            aria-label="Fermer"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* LIST */}
      <div className="ref-list-header">
        <h3>Liste des éléments</h3>
        <span>{rows.length} élément(s)</span>
      </div>

      <div className="ref-list">

        {loading ? (
          <div className="ref-empty">
            <LoaderCircle size={25} className="ref-spin" />
            <span>Chargement des données...</span>
          </div>
        ) : rows.length === 0 ? (
          <div className="ref-empty">
            <div className="ref-empty-icon">
              <FolderOpen size={27} />
            </div>

            <strong>Aucun élément enregistré</strong>

            <span>
              Ajoutez votre premier élément avec le formulaire ci-dessus.
            </span>
          </div>
        ) : (
          rows.map((item, index) => (
            <div className="ref-list-item" key={item.id}>

              <div className="ref-item-left">

                <div className="ref-item-number">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="ref-item-name">
                  <strong>{item.nom}</strong>
                  <span>
                    {isCategory ? 'Catégorie d’infrastructure' : 'Unité administrative'}
                  </span>
                </div>

              </div>

              <button
                className="ref-delete-btn"
                onClick={() => del(item)}
                disabled={deletingId === item.id}
                title="Supprimer"
                aria-label={`Supprimer ${item.nom}`}
              >
                {deletingId === item.id
                  ? <LoaderCircle size={16} className="ref-spin" />
                  : <Trash2 size={16} />
                }
              </button>

            </div>
          ))
        )}

      </div>

      {/* FOOTER */}
      <div className="ref-section-footer">
        <span>
          <span className="ref-online-dot" />
          Données enregistrées dans la base
        </span>
      </div>

    </section>
  )
}

export default function Referentiels() {
  return (
    <div className="ref-page">

      {/* PAGE HEADER */}
      <div className="ref-page-header">

        <div className="ref-page-heading">

          <div className="ref-page-icon">
            <Layers3 size={25} />
          </div>

          <div>
            <h1>Gestion des référentiels</h1>
            <p>
              Gérez les catégories d'infrastructures et les divisions
              administratives de la Commune Urbaine de Toamasina.
            </p>
          </div>

        </div>

      </div>

      {/* INFORMATION */}
      <div className="ref-info-banner">
        <AlertCircle size={19} />

        <p>
          Les référentiels sont utilisés pour organiser les infrastructures.
          Vérifiez les données avant toute suppression.
        </p>
      </div>

      {/* SECTIONS */}
      <div className="ref-grid">

        <Section
          title="Catégories"
          path="/categories"
          type="category"
          hint="Types d'infrastructures publiques enregistrés dans le système."
        />

        <Section
          title="Fokontany"
          path="/fokontany"
          type="fokontany"
          hint="Noms des fokontany issus de sources administratives officielles."
        />

      </div>

    </div>
  )
}
