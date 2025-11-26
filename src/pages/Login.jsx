import React, { useState } from 'react'
import api from '../api/api'
import { setToken, setUser } from '../auth/authProvider'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/token/', { username, password })
      const access = res.data.access
      setToken(access)
      // optionally fetch user profile
      const profile = await api.get('/employees/?search=' + username) // small heuristic
      // save simplified user
      setUser({ username })
      window.location.href = '/'
    } catch (err) {
      setError('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white p-6 rounded shadow w-full max-w-md" onSubmit={submit}>
        <h2 className="text-xl font-semibold mb-4">Login</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <label className="block mb-2">
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="w-full p-2 border rounded" />
        </label>
        <label className="block mb-4">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full p-2 border rounded" />
        </label>
        <button disabled={loading} className="w-full p-2 bg-blue-600 text-white rounded">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
