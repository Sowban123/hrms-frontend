import React, { useEffect, useState } from 'react'
import api from '../../api/api'
import { Link } from 'react-router-dom'

export default function EmployeeList(){
  const [employees, setEmployees] = useState([])
  useEffect(()=> {
    api.get('/employees/').then(res => setEmployees(res.data)).catch(()=>{})
  }, [])

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Employees</h2>
        <Link className="p-2 bg-blue-600 text-white rounded" to="/employees/new">Add Employee</Link>
      </div>
      <div className="grid gap-3">
        {employees.map(emp => (
          <div className="p-4 bg-white rounded shadow" key={emp.id}>
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{emp.first_name} {emp.last_name}</div>
                <div className="text-sm text-gray-500">{emp.email}</div>
              </div>
              <div>{emp.department?.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
