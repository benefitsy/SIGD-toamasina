
import { useEffect, useState } from 'react'
import {
  Users as UsersIcon,
  UserPlus,
  ShieldCheck,
  UserRound,
  Trash2,
  RefreshCw,
  Mail,
  LockKeyhole,
  Search,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  UserCog
} from 'lucide-react'

import api, { errMsg } from '../services/api'
import './Users.css'

export default function Users() {
  const [rows, setRows] = useState([])
  const [f, setF] = useState({
    nom: '',
    email: '',
    password: '',
    role: 'utilisateur'
  })

  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [search, setSearch] = useState('')

  const load = async () => {
    setLoading(true)
    setErr('')

    try {
      const r = await api.get('/users')
      setRows(Array.isArray(r.data) ? r.data : [])
    } catch (x) {
      setErr(errMsg(x))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const add = async (e) => {
    e.preventDefault()
    setErr('')
    setSuccess('')

    const cleanName = f.nom.trim()
    const cleanEmail = f.email.trim()

    if (!cleanName || !cleanEmail || !f.password) {
      setErr('Veuillez remplir tous les champs.')
      return
    }

    if (f.password.length < 8) {
      setErr('Le mot de passe doit contenir au moins 8 caractères.')
      return
    }

    setSaving(true)

    try {
      await api.post('/users', {
        nom: cleanName,
        email: cleanEmail,
        password: f.password,
        role: f.role
      })

      setF({
        nom: '',
        email: '',
        password: '',
        role: 'utilisateur'
      })

      setSuccess('Le compte utilisateur a été créé avec succès.')
      await load()
    } catch (x) {
      setErr(errMsg(x))
    } finally {
      setSaving(false)
    }
  }

  const del = async (u) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer le compte de ${u.nom} ?`)) {
      return
    }

    setErr('')
    setSuccess('')
    setDeleting(u.id)

    try {
      await api.delete(`/users/${u.id}`)
      setSuccess('Le compte a été supprimé avec succès.')
      await load()
    } catch (x) {
      setErr(errMsg(x))
    } finally {
      setDeleting(null)
    }
  }

  const filteredRows = rows.filter((u) => {
    const value = search.toLowerCase()

    return (
      (u.nom || '').toLowerCase().includes(value) ||
      (u.email || '').toLowerCase().includes(value) ||
      (u.role || '').toLowerCase().includes(value)
    )
  })

  const admins = rows.filter((u) => u.role === 'admin').length
  const users = rows.filter((u) => u.role === 'utilisateur').length

  return (
    <div className="users-page">

      {/* HEADER */}
      <div className="users-header">
        <div>
          <div className="users-eyebrow">
            <UserCog size={15} />
            ADMINISTRATION
          </div>

          <h1>Gestion des utilisateurs</h1>

          <p>
            Gérez les comptes, les accès et les rôles des utilisateurs
            de la plateforme SIGD TOAMASINA.
          </p>
        </div>

        <button
          type="button"
          className="users-refresh-btn"
          onClick={load}
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'users-spin' : ''} />
          Actualiser
        </button>
      </div>

      {/* ALERTS */}
      {err && (
        <div className="users-alert users-alert-error">
          <AlertCircle size={18} />
          <span>{err}</span>
        </div>
      )}

      {success && (
        <div className="users-alert users-alert-success">
          <CheckCircle2 size={18} />
          <span>{success}</span>
        </div>
      )}

      {/* STATISTICS */}
      <div className="users-stats-grid">

        <div className="users-stat-card">
          <div className="users-stat-icon users-icon-blue">
            <UsersIcon size={22} />
          </div>
          <div>
            <span>Total des comptes</span>
            <strong>{rows.length}</strong>
            <small>Utilisateurs enregistrés</small>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon users-icon-purple">
            <ShieldCheck size={22} />
          </div>
          <div>
            <span>Administrateurs</span>
            <strong>{admins}</strong>
            <small>Accès de gestion</small>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon users-icon-green">
            <UserRound size={22} />
          </div>
          <div>
            <span>Utilisateurs</span>
            <strong>{users}</strong>
            <small>Accès standard</small>
          </div>
        </div>

      </div>

      {/* CREATE USER */}
      <section className="users-panel">

        <div className="users-panel-header">
          <div className="users-panel-title">
            <div className="users-heading-icon">
              <UserPlus size={19} />
            </div>

            <div>
              <h2>Créer un compte</h2>
              <p>Ajouter un nouvel utilisateur à la plateforme</p>
            </div>
          </div>
        </div>

        <form onSubmit={add} className="users-form">

          <div className="users-form-grid">

            <div className="users-field">
              <label htmlFor="user-nom">Nom complet</label>

              <div className="users-input-wrap">
                <UserRound size={17} />
                <input
                  id="user-nom"
                  type="text"
                  placeholder="Nom de l'utilisateur"
                  required
                  value={f.nom}
                  onChange={(e) =>
                    setF({ ...f, nom: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="users-field">
              <label htmlFor="user-email">Adresse email</label>

              <div className="users-input-wrap">
                <Mail size={17} />
                <input
                  id="user-email"
                  type="email"
                  placeholder="exemple@email.com"
                  required
                  value={f.email}
                  onChange={(e) =>
                    setF({ ...f, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="users-field">
              <label htmlFor="user-password">Mot de passe</label>

              <div className="users-input-wrap">
                <LockKeyhole size={17} />
                <input
                  id="user-password"
                  type="password"
                  placeholder="8 caractères minimum"
                  required
                  minLength={8}
                  value={f.password}
                  onChange={(e) =>
                    setF({ ...f, password: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="users-field">
              <label htmlFor="user-role">Rôle du compte</label>

              <div className="users-input-wrap users-select-wrap">
                <ShieldCheck size={17} />

                <select
                  id="user-role"
                  value={f.role}
                  onChange={(e) =>
                    setF({ ...f, role: e.target.value })
                  }
                >
                  <option value="utilisateur">Utilisateur</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>
            </div>

          </div>

          <div className="users-form-footer">
            <p>
              <LockKeyhole size={14} />
              Les mots de passe sont protégés par le système
              d'authentification.
            </p>

            <button
              type="submit"
              className="users-create-btn"
              disabled={saving}
            >
              {saving ? (
                <>
                  <LoaderCircle size={17} className="users-spin" />
                  Création...
                </>
              ) : (
                <>
                  <UserPlus size={17} />
                  Créer le compte
                </>
              )}
            </button>
          </div>

        </form>
      </section>

      {/* USERS TABLE */}
      <section className="users-panel users-list-panel">

        <div className="users-panel-header users-list-header">
          <div className="users-panel-title">
            <div className="users-heading-icon">
              <UsersIcon size={19} />
            </div>

            <div>
              <h2>Liste des utilisateurs</h2>
              <p>
                {filteredRows.length} compte(s) affiché(s)
              </p>
            </div>
          </div>

          <div className="users-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Rechercher un utilisateur..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="users-table-container">
          <table className="users-table">

            <thead>
              <tr>
                <th>UTILISATEUR</th>
                <th>ADRESSE EMAIL</th>
                <th>RÔLE</th>
                <th className="users-action-heading">ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="4" className="users-empty">
                    <LoaderCircle size={24} className="users-spin" />
                    <span>Chargement des utilisateurs...</span>
                  </td>
                </tr>
              ) : filteredRows.length === 0 ? (
                <tr>
                  <td colSpan="4" className="users-empty">
                    <UsersIcon size={28} />
                    <span>
                      {search
                        ? 'Aucun utilisateur trouvé.'
                        : 'Aucun utilisateur enregistré.'}
                    </span>
                  </td>
                </tr>
              ) : (
                filteredRows.map((u) => (
                  <tr key={u.id}>

                    <td>
                      <div className="users-identity">
                        <div className="users-avatar">
                          {(u.nom || '?').charAt(0).toUpperCase()}
                        </div>

                        <strong>{u.nom}</strong>
                      </div>
                    </td>

                    <td>
                      <div className="users-email">
                        <Mail size={15} />
                        {u.email}
                      </div>
                    </td>

                    <td>
                      <span
                        className={`users-role ${
                          u.role === 'admin'
                            ? 'users-role-admin'
                            : 'users-role-user'
                        }`}
                      >
                        {u.role === 'admin' ? (
                          <ShieldCheck size={14} />
                        ) : (
                          <UserRound size={14} />
                        )}

                        {u.role === 'admin'
                          ? 'Administrateur'
                          : 'Utilisateur'}
                      </span>
                    </td>

                    <td className="users-action-cell">
                      <button
                        type="button"
                        className="users-delete-btn"
                        title="Supprimer le compte"
                        onClick={() => del(u)}
                        disabled={deleting === u.id}
                      >
                        {deleting === u.id ? (
                          <LoaderCircle
                            size={16}
                            className="users-spin"
                          />
                        ) : (
                          <Trash2 size={16} />
                        )}
                        Supprimer
                      </button>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

      </section>

    </div>
  )
}
