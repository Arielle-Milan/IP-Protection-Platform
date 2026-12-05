import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark p-4">
      <div className="bg-darker rounded-lg p-8 w-full max-w-md border border-gray">
        <h1 className="text-2xl font-bold text-white text-center mb-6">IP Protection Platform</h1>
        {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-gray border border-gray rounded-lg mb-3 text-white" required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 bg-gray border border-gray rounded-lg mb-4 text-white" required />
          <button type="submit" className="w-full bg-primary text-white p-3 rounded-lg font-semibold">Login</button>
        </form>
        <p className="text-center text-gray-400 text-sm mt-4">Don't have an account? <Link to="/register" className="text-primary hover:underline">Create Account</Link></p>
      </div>
    </div>
  )
}