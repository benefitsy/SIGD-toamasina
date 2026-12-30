import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Infrastructures from './pages/Infrastructures'
import InfrastructureForm from './pages/InfrastructureForm'
import MapView from './pages/MapView'
import Statistics from './pages/Statistics'
import Users from './pages/Users'
import Referentiels from './pages/Referentiels'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/infrastructures" element={<Infrastructures />} />
              <Route path="/carte" element={<MapView />} />
              <Route path="/statistiques" element={<Statistics />} />
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/infrastructures/nouvelle" element={<InfrastructureForm />} />
                <Route path="/infrastructures/:id/modifier" element={<InfrastructureForm />} />
                <Route path="/utilisateurs" element={<Users />} />
                <Route path="/referentiels" element={<Referentiels />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
