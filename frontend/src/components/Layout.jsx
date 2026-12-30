
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Building2,
  Map as MapIcon,
  BarChart3,
  Users,
  Settings,
  LogOut,
  MapPin,
  ShieldCheck,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import './Layout.css'

const navigation = [
  { to: '/', label: 'Tableau de bord', icon: LayoutDashboard },
  { to: '/infrastructures', label: 'Infrastructures', icon: Building2 },
  { to: '/carte', label: 'Carte géographique', icon: MapIcon },
  { to: '/statistiques', label: 'Statistiques', icon: BarChart3 },
]

export default function Layout() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app-shell">

      <aside className="app-sidebar">

        <div className="app-brand">
          <div className="brand-logo">
            <MapPin size={25} />
          </div>

          <div className="brand-text">
            <strong>SIGD TOAMASINA</strong>
            <span>Infrastructures publiques</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section-label">
          MENU PRINCIPAL
        </div>

        <nav className="app-navigation">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `app-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}

          {isAdmin && (
            <>
              <div className="sidebar-section-label sidebar-admin-label">
                ADMINISTRATION
              </div>

              <NavLink
                to="/referentiels"
                className={({ isActive }) =>
                  `app-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Settings size={19} />
                <span>Catégories et fokontany</span>
              </NavLink>

              <NavLink
                to="/utilisateurs"
                className={({ isActive }) =>
                  `app-nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Users size={19} />
                <span>Utilisateurs</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-system-status">
            <span className="system-status-dot" />
            <span>Système SIGD</span>
            <small>Connecté</small>
          </div>

          <div className="sidebar-user">
            <div className="user-avatar">
              {(user?.nom || 'U').charAt(0).toUpperCase()}
            </div>

            <div className="user-details">
              <strong>{user?.nom || 'Utilisateur'}</strong>
              <span>
                {isAdmin ? (
                  <>
                    <ShieldCheck size={12} />
                    Administrateur
                  </>
                ) : (
                  'Utilisateur'
                )}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            <span>Déconnexion</span>
          </button>

          <div className="sidebar-copyright">
            SIGD TOAMASINA · 2026
          </div>

        </div>
      </aside>

      <main className="app-main">
        <div className="app-content">
          <Outlet />
        </div>
      </main>

    </div>
  )
}
