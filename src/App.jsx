import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import EmployeeList from './pages/Employees/EmployeeList'
import EmployeeForm from './pages/Employees/EmployeeForm'
import Attendance from './pages/Attendance/Attendance'
import Leaves from './pages/Leaves/Leaves'
import Payroll from './pages/Payroll/Payroll'
import Search from './pages/Search'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={
        <ProtectedRoute>
          <Layout><Dashboard /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/employees" element={
        <ProtectedRoute>
          <Layout><EmployeeList /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/employees/new" element={
        <ProtectedRoute>
          <Layout><EmployeeForm /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/attendance" element={
        <ProtectedRoute>
          <Layout><Attendance /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/leaves" element={
        <ProtectedRoute>
          <Layout><Leaves /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/payroll" element={
        <ProtectedRoute>
          <Layout><Payroll /></Layout>
        </ProtectedRoute>
      } />

      <Route path="/search" element={
        <ProtectedRoute>
          <Layout><Search /></Layout>
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
