export default function Bars({ title, data, label = (x) => x }) {
  const max = Math.max(1, ...data.map((d) => d.total))
  return (
    <div className="card h-100"><div className="card-body">
      <h6 className="mb-3">{title}</h6>
      {data.length === 0 && <p className="text-muted small mb-0">Aucune donnée enregistrée.</p>}
      {data.map((d) => (
        <div key={d.nom} className="mb-2">
          <div className="d-flex justify-content-between small"><span>{label(d.nom)}</span><b>{d.total}</b></div>
          <div className="progress" style={{ height: 8 }}><div className="progress-bar" style={{ width: `${(d.total / max) * 100}%`, background: 'var(--mer-clair)' }} /></div>
        </div>
      ))}
    </div></div>
  )
}
