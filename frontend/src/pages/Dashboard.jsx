import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const [stats, setStats] = useState({ total_works: 0 })
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchStats = async () => {
      const response = await api.get('/works/dashboard/')
      setStats(response.data)
    }
    fetchStats()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-darker p-6 rounded-lg border border-gray">
          <h3 className="text-gray-400">Total Works</h3>
          <p className="text-3xl font-bold text-primary mt-2">{stats.total_works}</p>
        </div>
        <div className="bg-darker p-6 rounded-lg border border-gray">
          <h3 className="text-gray-400">Welcome</h3>
          <p className="text-white font-semibold">{user?.email}</p>
        </div>
        <div className="bg-darker p-6 rounded-lg border border-gray">
          <button onClick={() => navigate('/upload')} className="bg-primary text-white px-4 py-2 rounded-lg">Upload New Work</button>
        </div>
      </div>
    </div>
  )
}