import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MapContainer, TileLayer, CircleMarker, useMapEvents } from 'react-leaflet'
import api, { errMsg } from '../services/api'
import useRefs from '../hooks/useRefs'
import { ETATS, CENTER } from '../utils/constants'

function Picker({ pos, onPick }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) })
  return pos ? <CircleMarker center={pos} radius={10} pathOptions={{ color: '#e4572e' }} /> : null
}

const EMPTY = { nom: '', category_id: '', fokontany_id: '', type: '', description: '', adresse: '', latitude: '', longitude: '', etat: 'bon' }

export default function InfrastructureForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const { categories, fokontany } = useRefs()
  const [f, setF] = useState(EMPTY)
  const [err, setErr] = useState('')
  useEffect(() => {
    if (id) api.get(`/infrastructures/${id}`).then((r) => setF({ ...EMPTY, ...Object.fromEntries(Object.entries(r.data).map(([k, v]) => [k, v ?? ''])) }))
  }, [id])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const pos = f.latitude !== '' && f.longitude !== '' ? [Number(f.latitude), Number(f.longitude)] : null
  const submit = async (e) => {
    e.preventDefault(); setErr('')
    try {
      const body = { ...f, category_id: Number(f.category_id), fokontany_id: f.fokontany_id ? Number(f.fokontany_id) : null, latitude: Number(f.latitude), longitude: Number(f.longitude) }
      id ? await api.put(`/infrastructures/${id}`, body) : await api.post('/infrastructures', body)
      nav('/infrastructures')
    } catch (x) { setErr(errMsg(x)) }
  }
  return (
    <>
      <h1 className="h4 mb-3">{id ? "Modifier l'infrastructure" : 'Nouvelle infrastructure'}</h1>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={submit} className="row g-3">
        <div className="col-lg-6"><div className="card"><div className="card-body row g-2">
          <div className="col-12"><label className="form-label">Nom *</label><input className="form-control" required value={f.nom} onChange={set('nom')} /></div>
          <div className="col-md-6"><label className="form-label">Catégorie *</label><select className="form-select" required value={f.category_id} onChange={set('category_id')}><option value="">Choisir…</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
          <div className="col-md-6"><label className="form-label">Type</label><input className="form-control" value={f.type} onChange={set('type')} placeholder="Ex. : École primaire" /></div>
          <div className="col-md-6"><label className="form-label">Fokontany</label><select className="form-select" value={f.fokontany_id} onChange={set('fokontany_id')}><option value="">Non renseigné</option>{fokontany.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}</select></div>
          <div className="col-md-6"><label className="form-label">État</label><select className="form-select" value={f.etat} onChange={set('etat')}>{ETATS.map((x) => <option key={x.v} value={x.v}>{x.l}</option>)}</select></div>
          <div className="col-12"><label className="form-label">Adresse ou localisation</label><input className="form-control" value={f.adresse} onChange={set('adresse')} /></div>
          <div className="col-12"><label className="form-label">Description</label><textarea className="form-control" rows="3" value={f.description} onChange={set('description')} /></div>
          <div className="col-md-6"><label className="form-label">Latitude *</label><input className="form-control" type="number" step="any" required value={f.latitude} onChange={set('latitude')} /></div>
          <div className="col-md-6"><label className="form-label">Longitude *</label><input className="form-control" type="number" step="any" required value={f.longitude} onChange={set('longitude')} /></div>
          <div className="col-12 d-flex gap-2"><button className="btn btn-primary">Enregistrer</button><button type="button" className="btn btn-outline-secondary" onClick={() => nav('/infrastructures')}>Annuler</button></div>
        </div></div></div>
        <div className="col-lg-6"><div className="card"><div className="card-body">
          <p className="small text-muted">Cliquez sur la carte pour renseigner la latitude et la longitude, ou saisissez les valeurs relevées sur le terrain.</p>
          <MapContainer center={pos || CENTER} zoom={pos ? 16 : 12} style={{ height: 420 }}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Picker pos={pos} onPick={(la, lo) => setF((p) => ({ ...p, latitude: la.toFixed(6), longitude: lo.toFixed(6) }))} />
          </MapContainer>
        </div></div></div>
      </form>
    </>
  )
}
