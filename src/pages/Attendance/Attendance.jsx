import React, { useState } from 'react'
import api from '../../api/api'

export default function Attendance(){
  const [employeeId, setEmployeeId] = useState('')
  const [message, setMessage] = useState('')

  const checkIn = async () => {
    try {
      const res = await api.post('/attendance/check_in/', { employee_id: employeeId })
      setMessage('Checked in: ' + (res.data.check_in || 'ok'))
    } catch (err) {
      setMessage('Error')
    }
  }

  const checkOut = async () => {
    try {
      const res = await api.post('/attendance/check_out/', { employee_id: employeeId })
      setMessage('Checked out: ' + (res.data.check_out || 'ok'))
    } catch (err) {
      setMessage('Error')
    }
  }

  return (
    <div>
      <h2 className="text-xl mb-2">Attendance</h2>
      <input className="p-2 border mr-2" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} placeholder="Employee DB id" />
      <button onClick={checkIn} className="p-2 bg-blue-600 text-white mr-2 rounded">Check-in</button>
      <button onClick={checkOut} className="p-2 bg-gray-600 text-white rounded">Check-out</button>
      <div className="mt-3">{message}</div>
    </div>
  )
}
