import React, { useState, useEffect } from 'react'
import api from '../../api/api'
import { useNavigate } from 'react-router-dom'

export default function EmployeeForm(){
  const [first_name, setFirstName] = useState('')
  const [last_name, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [roleId, setRoleId] = useState('')
  const [departments, setDepartments] = useState([])
  const [roles, setRoles] = useState([])
  const nav = useNavigate()

  useEffect(()=> {
    api.get('/employees/departments/').then(r => setDepartments(r.data)).catch(()=>{})
    api.get('/employees/roles/').then(r => setRoles(r.data)).catch(()=>{})
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    const data = { employee_id: `EMP${Date.now().toString().slice(-4)}`, first_name, last_name, email, department_id: departmentId, role_id: roleId }
    await api.post('/employees/', data)
    nav('/employees')
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-xl">
      <h2 className="text-lg mb-3">Add Employee</h2>
      <input className="w-full p-2 border mb-2" value={first_name} onChange={e=>setFirstName(e.target.value)} placeholder="First name" />
      <input className="w-full p-2 border mb-2" value={last_name} onChange={e=>setLastName(e.target.value)} placeholder="Last name" />
      <input className="w-full p-2 border mb-2" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <select className="w-full p-2 border mb-2" value={departmentId} onChange={e=>setDepartmentId(e.target.value)}>
        <option value="">Select department</option>
        {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
      </select>
      <select className="w-full p-2 border mb-2" value={roleId} onChange={e=>setRoleId(e.target.value)}>
        <option value="">Select role</option>
        {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
      </select>
      <button className="p-2 bg-green-600 text-white rounded">Save</button>
    </form>
  )
}
