import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [formData, setFormData] = useState({ email: '', username: '', password: '', password2: '' })
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.password !== formData.password2) {
      setError('Passwords do not match')
      return
    }
    try {
      await register(formData)
      navigate('/login')
    } catch {
      setError('Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark p-4">
      <div className="bg-darker rounded-lg p-8 w-full max-w-md border border-gray">
        <h1 className="text-2xl font-bold text-white text-center mb-6">Create Account</h1>
        {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full p-3 bg-gray border border-gray rounded-lg mb-3 text-white" required />
          <input type="text" placeholder="Username" onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="w-full p-3 bg-gray border border-gray rounded-lg mb-3 text-white" required />
          <input type="password" placeholder="Password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full p-3 bg-gray border border-gray rounded-lg mb-3 text-white" required />
          <input type="password" placeholder="Confirm Password" onChange={(e) => setFormData({ ...formData, password2: e.target.value })} className="w-full p-3 bg-gray border border-gray rounded-lg mb-4 text-white" required />
          <button type="submit" className="w-full bg-primary text-white p-3 rounded-lg font-semibold">Register</button>
        </form>
        <p className="text-center text-gray-400 text-sm mt-4">Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link></p>
      </div>
    </div>
  )
}