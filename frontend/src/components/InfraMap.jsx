import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { CENTER, catColor, etatLabel } from '../utils/constants'

export default function InfraMap({ items, height = 450 }) {
  return (
    <MapContainer center={CENTER} zoom={12} style={{ height, width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {items.map((i) => (
        <CircleMarker key={i.id} center={[i.latitude, i.longitude]} radius={9}
          pathOptions={{ color: '#fff', weight: 2, fillColor: catColor(i.category_id), fillOpacity: 0.95 }}>
          <Popup>
            <strong>{i.nom}</strong><br />{i.categorie}{i.type ? ` – ${i.type}` : ''}<br />
            État : {etatLabel(i.etat)}<br />{i.fokontany && <>Fokontany : {i.fokontany}<br /></>}
            {i.adresse}
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
