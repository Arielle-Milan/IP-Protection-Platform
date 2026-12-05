import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'

export default function UploadWork() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title) {
      setMessage('Title is required')
      return
    }
    setUploading(true)
    const formData = new FormData()
    formData.append('title', title)
    formData.append('description', description)
    if (file) formData.append('file', file)

    try {
      const response = await api.post('/works/upload/', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setMessage('Work uploaded successfully! Blockchain hash: ' + response.data.blockchain_ref?.slice(0, 32) + '...')
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (error) {
      if (error.response?.status === 409) {
        setMessage('Infringement alert: ' + error.response.data.original_work)
      } else {
        setMessage('Upload failed. Please try again.')
      }
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Register Digital Work</h1>
      <form onSubmit={handleSubmit} className="bg-darker rounded-lg p-6 border border-gray space-y-4">
        <div><label className="block text-gray-300 mb-2">Title *</label><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 bg-gray border border-gray rounded-lg text-white" required /></div>
        <div><label className="block text-gray-300 mb-2">Description</label><textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-3 bg-gray border border-gray rounded-lg text-white" rows="4" /></div>
        <div><label className="block text-gray-300 mb-2">File (Optional)</label><input type="file" onChange={(e) => setFile(e.target.files[0])} className="text-white" /></div>
        {message && <div className={`p-3 rounded-lg ${message.includes('successfully') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{message}</div>}
        <button type="submit" disabled={uploading} className="w-full bg-primary text-white p-3 rounded-lg font-semibold disabled:opacity-50">
          {uploading ? 'Uploading...' : 'Register Work'}
        </button>
      </form>
    </div>
  )
}