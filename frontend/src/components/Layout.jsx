import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  return (
    <div className="min-h-screen bg-dark">
      <nav className="bg-darker border-b border-gray px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-primary">IP Protection Platform</h1>
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="text-gray-300 hover:text-white">Dashboard</Link>
            <Link to="/upload" className="text-gray-300 hover:text-white">Upload</Link>
            <Link to="/search" className="text-gray-300 hover:text-white">Search</Link>
            <span className="text-gray-400">|</span>
            <span className="text-gray-300">{user?.email}</span>
            <button onClick={logout} className="text-red-400 hover:text-red-300">Logout</button>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-6">
        <Outlet />
      </main>
    </div>
  )
}