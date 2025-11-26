import React from 'react'
import { Link } from 'react-router-dom'
import { clearToken, getUser } from '../auth/authProvider'

export default function Navbar() {
  const user = getUser()
  const logout = () => {
    clearToken()
    window.location.href = '/login'
  }

  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        <div className="text-xl font-bold">HRMS</div>
        <nav className="space-x-4">
          <Link to="/">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/attendance">Attendance</Link>
          <Link to="/leaves">Leaves</Link>
          <Link to="/payroll">Payroll</Link>
          <Link to="/search">Search</Link>
        </nav>
        <div className="flex items-center gap-4">
          <div>{user ? user.username : ''}</div>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </div>
    </header>
  )
}
