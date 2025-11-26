import React, { useEffect, useState } from 'react'
import api from '../../api/api'

export default function Leaves(){
  const [leaves, setLeaves] = useState([])
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [type, setType] = useState('CASUAL')

  useEffect(()=> {
    api.get('/attendance/leaves/').then(r => setLeaves(r.data)).catch(()=>{})
  }, [])

  const apply = async () => {
    await api.post('/attendance/leaves/', { leave_type: type, start_date: start, end_date: end })
    const res = await api.get('/attendance/leaves/')
    setLeaves(res.data)
  }

  return (
    <div>
      <h2 className="text-xl mb-2">Leaves</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="flex gap-2">
          <input className="p-2 border" type="date" value={start} onChange={e=>setStart(e.target.value)} />
          <input className="p-2 border" type="date" value={end} onChange={e=>setEnd(e.target.value)} />
          <select className="p-2 border" value={type} onChange={e=>setType(e.target.value)}>
            <option value="CASUAL">Casual</option>
            <option value="SICK">Sick</option>
            <option value="EARNED">Earned</option>
          </select>
          <button onClick={apply} className="p-2 bg-blue-600 text-white rounded">Apply</button>
        </div>
      </div>

      <div className="grid gap-2">
        {leaves.map(l => (
          <div key={l.id} className="p-3 bg-white rounded shadow">
            {l.employee}: {l.leave_type} | {l.start_date} - {l.end_date} | {l.status}
          </div>
        ))}
      </div>
    </div>
  )
}
    