import React, { useEffect, useState } from 'react'
import api from '../api/api'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  useEffect(() => {
    // fetch a dashboard summary endpoint if you create one in backend
    api.get('/payroll/').then(res => setSummary({ payrollCount: res.data.length })).catch(()=>{})
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">Employees: --</div>
        <div className="p-4 bg-white rounded shadow">Leaves: --</div>
        <div className="p-4 bg-white rounded shadow">Payrolls: {summary ? summary.payrollCount : '—'}</div>
      </div>
    </div>
  )
}
