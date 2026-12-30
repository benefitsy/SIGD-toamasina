import { useCallback, useEffect, useState } from 'react'

import {
  Download,
  RefreshCw,
  Building2,
  Layers3,
  MapPin,
  Activity,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Database,
  PieChart,
} from 'lucide-react'

import api from '../services/api'
import { etatLabel } from '../utils/constants'

import './Statistics.css'

// Palette de couleurs des graphiques
const COLORS = [
  '#38bdf8',
  '#a78bfa',
  '#34d399',
  '#fbbf24',
  '#fb7185',
  '#2dd4bf',
  '#818cf8',
  '#f97316',
]

// Fonctions utilitaires
const getName = (item) =>
  item?.nom ??
  item?.etat ??
  item?.fokontany ??
  item?.name ??
  'Non renseigné'

const getTotal = (item) => Number(item?.total) || 0

const formatNumber = (value) =>
  Number(value || 0).toLocaleString('fr-FR')

const formatPercent = (value, total) =>
  total > 0 ? `${((value / total) * 100).toFixed(1)} %` : '0 %'


// =====================================================
// CARTE KPI AVEC COMPTEUR ANIMÉ
// =====================================================

function StatCard({ title, value, icon: Icon, color, description }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const target = Number(value) || 0
    const startTime = performance.now()
    const duration = 850

    let frame

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setDisplay(Math.round(target * eased))

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <article className={`statistics-kpi kpi-${color}`}>
      <div className="kpi-top">
        <div className="kpi-icon">
          <Icon size={21} />
        </div>

        <span className="kpi-decoration">
          <Activity size={15} />
        </span>
      </div>

      <div className="kpi-number">
        {formatNumber(display)}
      </div>

      <div className="kpi-title">{title}</div>

      <div className="kpi-description">
        {description}
      </div>
    </article>
  )
}


// =====================================================
// GRAPHIQUE CIRCULAIRE DONUT
// =====================================================

function DonutChart({
  title,
  subtitle,
  data = [],
  label = getName,
  icon: Icon = PieChart,
}) {
  const entries = data.map((item, index) => ({
    name: label(item),
    value: getTotal(item),
    color: COLORS[index % COLORS.length],
  }))

  const total = entries.reduce(
    (sum, entry) => sum + entry.value,
    0
  )

  let accumulated = 0

  const gradient = entries.map((entry) => {
    const start = total > 0
      ? (accumulated / total) * 100
      : 0

    accumulated += entry.value

    const end = total > 0
      ? (accumulated / total) * 100
      : 0

    return `${entry.color} ${start}% ${end}%`
  }).join(', ')

  return (
    <section className="statistics-panel donut-panel">

      <div className="statistics-panel-heading">
        <div className="statistics-heading-icon">
          <Icon size={18} />
        </div>

        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      {total === 0 ? (
        <div className="statistics-empty">
          Aucune donnée disponible
        </div>
      ) : (
        <>
          <div className="donut-layout">
            <div
              className="donut-chart"
              style={{
                background: `conic-gradient(${gradient})`,
              }}
              role="img"
              aria-label={`Graphique ${title}`}
            >
              <div className="donut-hole">
                <strong>{formatNumber(total)}</strong>
                <span>Total</span>
              </div>
            </div>
          </div>

          <div className="donut-legend">
            {entries.map((entry, index) => (
              <div
                className="legend-item"
                key={`${entry.name}-${index}`}
              >
                <span
                  className="legend-color"
                  style={{ background: entry.color }}
                />

                <span className="legend-name">
                  {entry.name}
                </span>

                <strong>
                  {formatNumber(entry.value)}
                </strong>

                <span className="legend-percent">
                  {formatPercent(entry.value, total)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

    </section>
  )
}


// =====================================================
// TABLEAU DE SYNTHÈSE
// =====================================================

function SummaryTable({
  title,
  subtitle,
  data = [],
  total,
  icon: Icon,
}) {
  return (
    <section className="statistics-panel">

      <div className="statistics-panel-heading">
        <div className="statistics-heading-icon">
          <Icon size={18} />
        </div>

        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="statistics-empty">
          Aucune donnée disponible
        </div>
      ) : (
        <div className="gis-table-wrap">
          <table className="gis-table">

            <thead>
              <tr>
                <th>Libellé</th>
                <th>Effectif</th>
                <th>Part</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={`${getName(item)}-${index}`}>
                  <td>{getName(item)}</td>

                  <td>
                    {formatNumber(getTotal(item))}
                  </td>

                  <td>
                    {formatPercent(getTotal(item), total)}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </section>
  )
}


// =====================================================
// CLASSEMENT PAR FOKONTANY
// =====================================================

function RankingChart({ data = [] }) {
  const entries = data
    .map((item) => ({
      name: getName(item),
      value: getTotal(item),
    }))
    .sort((a, b) => b.value - a.value)

  const max = Math.max(
    ...entries.map((item) => item.value),
    0
  )

  const total = entries.reduce(
    (sum, item) => sum + item.value,
    0
  )

  return (
    <section className="statistics-panel ranking-panel">

      <div className="statistics-panel-heading">
        <div className="statistics-heading-icon purple">
          <MapPin size={18} />
        </div>

        <div>
          <h2>Classement par fokontany</h2>
          <p>Répartition des infrastructures enregistrées</p>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="statistics-empty">
          Aucun fokontany renseigné
        </div>
      ) : (
        <div className="ranking-list">

          {entries.map((entry, index) => {
            const percent = total > 0
              ? (entry.value / total) * 100
              : 0

            const width = max > 0
              ? (entry.value / max) * 100
              : 0

            return (
              <div
                className="ranking-item"
                key={`${entry.name}-${index}`}
              >

                <div className="ranking-top">
                  <div className="ranking-name">
                    <span className="ranking-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span>{entry.name}</span>
                  </div>

                  <div className="ranking-value">
                    <strong>{formatNumber(entry.value)}</strong>
                    <span>{percent.toFixed(1)} %</span>
                  </div>
                </div>

                <div className="ranking-track">
                  <div
                    className="ranking-fill"
                    style={{
                      width: `${width}%`,
                      animationDelay: `${index * 80}ms`,
                    }}
                  />
                </div>

              </div>
            )
          })}

        </div>
      )}

      <div className="ranking-footer">
        <span>Total des infrastructures</span>
        <strong>{formatNumber(total)}</strong>
      </div>

    </section>
  )
}


// =====================================================
// PAGE PRINCIPALE STATISTIQUES
// =====================================================

export default function Statistics() {
  const [statistics, setStatistics] = useState(null)

  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)

  const [error, setError] = useState('')
  const [exportMessage, setExportMessage] = useState('')


  // Chargement des statistiques depuis l’API
  const loadData = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const statisticsResponse = await api.get('/statistics/dashboard')
      const dashboard = statisticsResponse.data?.data ?? statisticsResponse.data

      if (!dashboard || typeof dashboard !== 'object') {
        throw new Error('Format de réponse statistique invalide.')
      }

      setStatistics(dashboard)
    } catch (err) {
      console.error('Erreur chargement statistiques:', err)
      setStatistics(null)
      setError(
        err.response?.data?.message ||
        'Impossible de récupérer les données statistiques.'
      )
    } finally {
      setLoading(false)
    }
  }, [])


  useEffect(() => {
    loadData()
  }, [loadData])


  // Export CSV
  const exportCsv = async () => {
    setExporting(true)
    setExportMessage('')

    let url

    try {
      const response = await api.get(
        '/infrastructures/export/csv',
        { responseType: 'blob' }
      )

      const contentType =
        response.headers?.['content-type'] || 'text/csv'

      const blob = new Blob(
        [response.data],
        { type: contentType }
      )

      url = URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = 'infrastructures.csv'

      document.body.appendChild(link)
      link.click()
      link.remove()

      setExportMessage('Export CSV effectué avec succès.')

    } catch (err) {
      console.error('Erreur export CSV:', err)

      setExportMessage(
        'Échec de l’export CSV. Veuillez réessayer.'
      )

    } finally {
      if (url) {
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }

      setExporting(false)
    }
  }


  // État de chargement
  if (loading) {
    return (
      <div className="statistics-loading">
        <div className="statistics-spinner" />

        <h2>Chargement des statistiques</h2>

        <p>
          Récupération des données depuis PostgreSQL...
        </p>
      </div>
    )
  }


  // État d'erreur
  if (error) {
    return (
      <div className="statistics-error">

        <AlertCircle size={38} />

        <h2>Chargement impossible</h2>

        <p>{error}</p>

        <button onClick={loadData}>
          <RefreshCw size={16} />
          Réessayer
        </button>

      </div>
    )
  }


  if (!statistics) return null


  // Données reçues de l'API
  const categoryData = statistics.categories || []
  const stateData = statistics.etat || []
  const fokontanyData = statistics.fokontany || []

  const total = Number(statistics.total) || 0

  const categoryCount = categoryData.length
  const stateCount = stateData.length

  const fokontanyCount = fokontanyData.filter(
    (item) => getName(item) !== 'Non renseigné'
  ).length


  return (
    <main className="statistics-page">

      {/* =============================================
          EN-TÊTE
      ============================================== */}

      <header className="statistics-header">

        <div>
          <div className="statistics-eyebrow">
            <span className="statistics-live-dot" />
            ANALYSE ET INDICATEURS
          </div>

          <h1>Statistiques</h1>

          <p>
            Tableau de bord analytique des infrastructures
            publiques de la Commune Urbaine de Toamasina.
          </p>
        </div>

        <div className="statistics-actions">

          <button
            className="statistics-refresh"
            onClick={loadData}
            title="Actualiser les données"
          >
            <RefreshCw size={16} />
            Actualiser
          </button>

          <button
            className="statistics-export"
            onClick={exportCsv}
            disabled={exporting}
          >
            {exporting ? (
              <RefreshCw
                size={16}
                className="icon-spinning"
              />
            ) : (
              <Download size={16} />
            )}

            {exporting ? 'Export...' : 'Exporter CSV'}
          </button>

        </div>

      </header>


      {/* =============================================
          MESSAGE EXPORT
      ============================================== */}

      {exportMessage && (
        <div className="statistics-notice" role="status">
          {exportMessage}
        </div>
      )}


      {/* =============================================
          INDICATEUR GLOBAL
      ============================================== */}

      <section className="statistics-banner">

        <div className="statistics-banner-icon">
          <BarChart3 size={28} />
        </div>

        <div>
          <span>INDICATEUR GLOBAL</span>

          <h2>
            {formatNumber(total)} infrastructure(s) enregistrée(s)
          </h2>

          <p>
            Données issues des infrastructures présentes
            dans la base de données.
          </p>
        </div>

        <div className="statistics-banner-badge">
          <Database size={15} />
          PostgreSQL
        </div>

      </section>


      {/* =============================================
          CARTES KPI
      ============================================== */}

      <section className="statistics-kpis">

        <StatCard
          title="Infrastructures"
          value={total}
          icon={Building2}
          color="cyan"
          description="Total enregistré"
        />

        <StatCard
          title="Catégories"
          value={categoryCount}
          icon={Layers3}
          color="purple"
          description="Catégories présentes"
        />

        <StatCard
          title="États recensés"
          value={stateCount}
          icon={Activity}
          color="green"
          description="États présents dans les données"
        />

        <StatCard
          title="Fokontany"
          value={fokontanyCount}
          icon={MapPin}
          color="orange"
          description="Fokontany renseignés"
        />

      </section>


      {/* =============================================
          GRAPHIQUES DE RÉPARTITION
      ============================================== */}

      <div className="statistics-section-heading">

        <div>
          <h2>Graphiques de répartition</h2>
          <p>
            Analyse des infrastructures par catégorie, état et fokontany
          </p>
        </div>

        <span className="statistics-section-tag">
          <PieChart size={14} />
          Analyse statistique
        </span>

      </div>

      {/* GRAPHIQUES */}
        <div className="gis-charts-grid">

        <DonutChart
            title="Par catégorie"
            subtitle="Types d'infrastructures"
            data={categoryData}
            icon={Layers3}
        />

        <DonutChart
            title="Par état"
            subtitle="État des infrastructures"
            data={stateData}
            label={(item) =>
            etatLabel(item.etat ?? item.nom)
            }
            icon={Activity}
        />

        <DonutChart
            title="Par fokontany"
            subtitle="Répartition territoriale"
            data={fokontanyData}
            icon={MapPin}
        />

        </div>


      {/* =============================================
          TABLEAUX DE SYNTHÈSE
      ============================================== */}

      <div className="statistics-section-heading">

        <div>
          <h2>Tableaux de synthèse</h2>

          <p>
            Détail des effectifs et des proportions
          </p>
        </div>

      </div>


      <section className="gis-bottom-grid">

        <SummaryTable
          title="Synthèse par catégorie"
          subtitle="Effectifs par type d'infrastructure"
          data={categoryData}
          total={total}
          icon={Layers3}
        />

        <SummaryTable
          title="Synthèse par fokontany"
          subtitle="Répartition géographique"
          data={fokontanyData}
          total={total}
          icon={MapPin}
        />

      </section>


      {/* =============================================
          CLASSEMENT
      ============================================== */}

      <section className="statistics-ranking-section">

        <RankingChart data={fokontanyData} />

      </section>


      {/* =============================================
          PIED DE PAGE
      ============================================== */}

      <footer className="statistics-footer">

        <span>SIGD TOAMASINA</span>

        <span>
          <CheckCircle2 size={13} />
          Données issues de la base de données
        </span>

      </footer>

    </main>
  )
}