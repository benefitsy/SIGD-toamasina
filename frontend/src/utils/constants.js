export const ETATS = [
  { v: 'bon', l: 'Bon' }, { v: 'moyen', l: 'Moyen' },
  { v: 'mauvais', l: 'Mauvais' }, { v: 'hors_service', l: 'Hors service' },
]
export const etatLabel = (v) => ETATS.find((e) => e.v === v)?.l || v
export const COLORS = ['#14566a', '#e4572e', '#3a9d5d', '#c9962b', '#7b5ea7']
export const catColor = (id) => COLORS[(id - 1) % COLORS.length]
export const CENTER = [-18.1443, 49.3958] // vue initiale approximative (à vérifier avec QGIS/OSM)
