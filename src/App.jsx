import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store'
import { AppShell } from './components/layout/AppShell'
import { Toast } from './components/ui'
import { Login, Register } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Plan      from './pages/Plan'
import Nevera    from './pages/Nevera'
import Mercado   from './pages/Mercado'
import Recetas   from './pages/Recetas'
import Perfil    from './pages/Perfil'

function Private({ children }) {
  const { user } = useAuthStore()
  return user ? children : <Navigate to="/login" replace />
}

function Public({ children }) {
  const { user } = useAuthStore()
  return user ? <Navigate to="/" replace /> : children
}

function Wrap({ children }) {
  return <Private><AppShell>{children}</AppShell></Private>
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login"    element={<Public><Login /></Public>} />
        <Route path="/register" element={<Public><Register /></Public>} />
        <Route path="/"         element={<Wrap><Dashboard /></Wrap>} />
        <Route path="/plan"     element={<Wrap><Plan /></Wrap>} />
        <Route path="/nevera"   element={<Wrap><Nevera /></Wrap>} />
        <Route path="/mercado"  element={<Wrap><Mercado /></Wrap>} />
        <Route path="/recetas"  element={<Wrap><Recetas /></Wrap>} />
        <Route path="/perfil"   element={<Wrap><Perfil /></Wrap>} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
      <Toast />
    </>
  )
}
