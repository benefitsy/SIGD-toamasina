
import { useEffect, useMemo, useState } from 'react'
import {
  Building2,
  School,
  Hospital,
  Landmark,
  MapPin,
  Activity,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Map,
  Layers3,
  ArrowUpRight,
  Database,
} from 'lucide-react'

import api from '../services/api'
import InfraMap from '../components/InfraMap'
import { etatLabel } from '../utils/constants'
import './Dashboard.css'

const categoryIcon = (name = '') => {
  const value = name.toLowerCase()

  if (value.includes('scol')) return School
  if (value.includes('sant')) return Hospital
  if (value.includes('administr')) return Landmark

  return Building2
}

const categoryColor = (name = '') => {
  const value = name.toLowerCase()

  if (value.includes('scol')) return 'blue'
  if (value.includes('sant')) return 'green'
  if (value.includes('administr')) return 'purple'

  return 'cyan'
}

function StatCard({ title, value, icon: Icon, color, subtitle }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const target = Number(value) || 0
    const duration = 900
    const start = performance.now()
    let frame

    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setCount(Math.round(target * eased))

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <div className={`dashboard-stat stat-${color}`}>
      <div className="stat-top">
        <div className="stat-icon">
          <Icon size={22} strokeWidth={2} />
        </div>
        <span className="stat-indicator">
          <Activity size={13} />
          Données
        </span>
      </div>

      <div className="stat-value">{count.toLocaleString('fr-FR')}</div>
      <div className="stat-title">{title}</div>

      {subtitle && <div className="stat-subtitle">{subtitle}</div>}

      <div className="stat-decoration" />
    </div>
  )
}

function DistributionCard({ title, data = [], label = (v) => v, icon: Icon }) {
  const total = data.reduce(
    (sum, item) => sum + (Number(item.total) || 0),
    0
  )

  const colors = [
    '#38bdf8',
    '#34d399',
    '#a78bfa',
    '#fbbf24',
    '#fb7185',
    '#2dd4bf',
  ]

  return (
    <section className="dashboard-panel distribution-panel">
      <div className="panel-heading">
        <div className="panel-heading-icon">
          <Icon size={18} />
        </div>
        <div>
          <h2>{title}</h2>
          <p>Répartition des infrastructures</p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="dashboard-empty">
          Aucune donnée disponible
        </div>
      ) : (
        <div className="distribution-list">
          {data.map((item, index) => {
            const amount = Number(item.total) || 0
            const percent = total > 0 ? (amount / total) * 100 : 0

            return (
              <div className="distribution-item" key={item.id ?? item.nom ?? item.etat ?? index}>
                <div className="distribution-label">
                  <span className="distribution-dot" style={{ background: colors[index % colors.length] }} />
                  <span>{label(item.nom ?? item.etat ?? 'Non renseigné')}</span>
                  <strong>{amount}</strong>
                </div>

                <div className="distribution-track">
                  <div
                    className="distribution-fill"
                    style={{
                      width: `${percent}%`,
                      background: colors[index % colors.length],
                      animationDelay: `${index * 100}ms`,
                    }}
                  />
                </div>

                <div className="distribution-percent">
                  {percent.toFixed(1)} %
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="panel-total">
        <span>Total</span>
        <strong>{total.toLocaleString('fr-FR')}</strong>
      </div>
    </section>
  )
}

export default function Dashboard() {
  const [statistics, setStatistics] = useState(null)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadDashboard = async () => {
    setLoading(true)
    setError('')

    try {
      const [statsResponse, infraResponse] = await Promise.all([
        api.get('/statistics/dashboard'),
        api.get('/infrastructures'),
      ])

      setStatistics(statsResponse.data)
      setItems(Array.isArray(infraResponse.data) ? infraResponse.data : [])
    } catch (err) {
      console.error('Erreur Dashboard:', err)
      setError(
        err.response?.data?.message ||
        'Impossible de charger les données du tableau de bord.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const totalCategories = useMemo(
    () => statistics?.categories?.length || 0,
    [statistics]
  )

  const totalMapped = useMemo(
    () => items.filter((item) =>
      Number.isFinite(Number(item.latitude)) &&
      Number.isFinite(Number(item.longitude))
    ).length,
    [items]
  )

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner" />
        <h3>Chargement du tableau de bord</h3>
        <p>Récupération des données SIGD TOAMASINA...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <AlertCircle size={34} />
        <h3>Erreur de chargement</h3>
        <p>{error}</p>
        <button onClick={loadDashboard}>
          <RefreshCw size={16} />
          Réessayer
        </button>
      </div>
    )
  }

  if (!statistics) return null

  return (
    <main className="dashboard-page">

      <header className="dashboard-header">
        <div>
          <div className="dashboard-eyebrow">
            <span className="live-dot" />
            SYSTÈME D'INFORMATION GÉOGRAPHIQUE
          </div>

          <h1>Tableau de bord</h1>

          <p>
            Vue générale des infrastructures publiques de Toamasina
          </p>
        </div>

        <button className="dashboard-refresh" onClick={loadDashboard}>
          <RefreshCw size={16} />
          Actualiser
        </button>
      </header>

      <section className="dashboard-welcome">
        <div>
          <span className="welcome-label">SIGD TOAMASINA</span>
          <h2>Gestion des infrastructures publiques</h2>
          <p>
            Suivi, consultation et localisation des équipements publics
            de la commune.
          </p>
        </div>

        <div className="welcome-symbol">
          <Map size={66} strokeWidth={1.2} />
        </div>
      </section>

      <section className="dashboard-stats">
        <StatCard
          title="Infrastructures"
          value={statistics.total}
          icon={Building2}
          color="cyan"
          subtitle="Total enregistré dans la base"
        />

        {(statistics.categories || []).map((category) => {
          const Icon = categoryIcon(category.nom)

          return (
            <StatCard
              key={category.id}
              title={category.nom}
              value={category.total}
              icon={Icon}
              color={categoryColor(category.nom)}
              subtitle="Éléments enregistrés"
            />
          )
        })}
      </section>

      <section className="dashboard-section-title">
        <div>
          <h2>Analyse statistique</h2>
          <p>Répartition des infrastructures enregistrées</p>
        </div>

        <div className="section-chip">
          <Database size={14} />
          PostgreSQL
        </div>
      </section>

      <section className="dashboard-charts">
        <DistributionCard
          title="État des infrastructures"
          data={statistics.etat || []}
          label={(value) => etatLabel(value)}
          icon={Activity}
        />

        <DistributionCard
          title="Par catégorie"
          data={statistics.categories || []}
          icon={Layers3}
        />

        <DistributionCard
          title="Par fokontany"
          data={statistics.fokontany || []}
          icon={MapPin}
        />
      </section>

      <section className="dashboard-section-title map-section-title">
        <div>
          <h2>Localisation géographique</h2>
          <p>Visualisation cartographique des infrastructures</p>
        </div>

        <div className="section-chip">
          <MapPin size={14} />
          {totalMapped} position(s) renseignée(s)
        </div>
      </section>

      <section className="dashboard-panel map-panel">
        <div className="panel-heading">
          <div className="panel-heading-icon">
            <Map size={18} />
          </div>

          <div>
            <h2>Aperçu cartographique</h2>
            <p>Carte des infrastructures publiques</p>
          </div>

          <div className="map-status">
            <span className="live-dot" />
            Carte interactive
          </div>
        </div>

        <div className="dashboard-map">
          <InfraMap items={items} height={430} />
        </div>

        <div className="map-footer">
          <span>
            <MapPin size={14} />
            {items.length} infrastructure(s) chargée(s)
          </span>

          <span>
            <CheckCircle2 size={14} />
            {totalMapped} coordonnée(s) exploitable(s)
          </span>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>SIGD TOAMASINA</span>
        <span>Gestion et localisation des infrastructures publiques</span>
      </footer>

    </main>
  )
}
