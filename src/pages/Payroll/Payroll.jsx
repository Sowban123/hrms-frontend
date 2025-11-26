import React, { useState, useEffect } from 'react'
import api from '../../api/api'

export default function Payroll(){
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [year, setYear] = useState(new Date().getFullYear())
  const [jobs, setJobs] = useState([])

  const generate = async () => {
    await api.post('/payroll/generate/', { month, year })
    alert('Payroll generation scheduled (or run)')
  }

  useEffect(() => {
    api.get('/payroll/').then(r=>setJobs(r.data)).catch(()=>{})
  }, [])

  const download = async (id) => {
    const res = await api.get(`/payroll/${id}/download/`, { responseType: 'blob' })
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement('a')
    a.href = url
    a.download = `payslip_${id}.pdf`
    a.click()
  }

  return (
    <div>
      <h2 className="text-xl mb-2">Payroll</h2>
      <div className="mb-4">
        <input type="number" value={month} onChange={e=>setMonth(e.target.value)} className="p-2 border mr-2" />
        <input type="number" value={year} onChange={e=>setYear(e.target.value)} className="p-2 border mr-2" />
        <button onClick={generate} className="p-2 bg-green-600 text-white rounded">Generate</button>
      </div>

      <div className="grid gap-2">
        {jobs.map(j => (
          <div className="p-3 bg-white rounded shadow flex justify-between" key={j.id}>
            <div>{j.employee?.first_name} {j.month}/{j.year} - ₹{j.net_pay}</div>
            <button onClick={()=>download(j.id)} className="p-2 bg-blue-600 text-white rounded">Download</button>
          </div>
        ))}
      </div>
    </div>
  )
}
