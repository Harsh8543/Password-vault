import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Vault from './pages/Vault'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [email, setEmail] = useState(localStorage.getItem('email') || '')
  // Master password is kept in memory only
  const [masterPassword, setMasterPassword] = useState('')

  const handleLogin = ({ token, email, masterPassword }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('email', email)
    setToken(token)
    setEmail(email)
    setMasterPassword(masterPassword)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('email')
    setToken(null)
    setEmail('')
    setMasterPassword('')
  }

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/vault"
        element={
          token ? (
            <Vault
              token={token}
              email={email}
              masterPassword={masterPassword}
              onLogout={handleLogout}
              setMasterPassword={setMasterPassword}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route path="/" element={<Navigate to={token ? '/vault' : '/login'} />} />
    </Routes>
  )
}
