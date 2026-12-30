import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { errMsg } from '../services/api'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault(); setErr('')
    try { await login(f.email, f.password); nav('/') } catch (x) { setErr(errMsg(x)) }
  }
  return (
    <div className="login-wrap">
      <form onSubmit={submit} className="card p-4 shadow" style={{ width: 360, maxWidth: '100%' }}>
        <h1 className="h4 mb-1">SIGD TOAMASINA</h1>
        <p className="text-muted small">Gestion et localisation des infrastructures publiques</p>
        {err && <div className="alert alert-danger py-2">{err}</div>}
        <input className="form-control mb-2" type="email" placeholder="Adresse email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <input className="form-control mb-3" type="password" placeholder="Mot de passe" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button className="btn btn-primary w-100">Se connecter</button>
      </form>
    </div>
  )
}
