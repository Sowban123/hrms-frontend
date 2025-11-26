import React, { useState } from 'react'
import api from '../api/api'

export default function Search(){
  const [q, setQ] = useState('')
  const [results, setResults] = useState([])

  const search = async () => {
    try {
      const res = await api.get(`/employees/search/?q=${encodeURIComponent(q)}`)
      setResults(res.data)
    } catch (err) {
      // fallback to backend search endpoint if different
      alert('Search failed')
    }
  }

  return (
    <div>
      <h2 className="text-xl mb-2">Search</h2>
      <div className="flex gap-2 mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} className="p-2 border" placeholder="Search employees by name, email" />
        <button onClick={search} className="p-2 bg-blue-600 text-white rounded">Search</button>
      </div>

      <div className="grid gap-2">
        {results.map(r => (
          <div key={r._id || r.id} className="p-3 bg-white rounded shadow">
            {r._source ? r._source.name : `${r.first_name} ${r.last_name}`} — {r._source?.department || r.department?.name}
          </div>
        ))}
      </div>
    </div>
  )
}
