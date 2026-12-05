import { useState } from 'react'
import api from '../api/client'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setSearched(true)
    try {
      const response = await api.get(`/works/search/?q=${encodeURIComponent(query)}`)
      setResults(response.data.results || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">AI-Powered Similarity Search</h1>
      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Describe your work or enter keywords..." className="flex-1 p-3 bg-gray border border-gray rounded-lg text-white" />
        <button type="submit" disabled={loading} className="bg-primary text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      {loading && <p className="text-gray-400">Analyzing similarity with TF-IDF...</p>}
      {searched && !loading && results.length === 0 && (
        <div className="bg-darker p-6 rounded-lg border border-gray text-gray-400">No similar works found. Your work may be original!</div>
      )}
      <div className="space-y-4">
        {results.map((result) => (
          <div key={result.id} className="bg-darker p-5 rounded-lg border border-gray">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-semibold">{result.title}</h3>
                <p className="text-gray-400 text-sm">Owner: {result.owner}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                result.similarity > 75 ? 'bg-red-500/20 text-red-400' :
                result.similarity > 50 ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-green-500/20 text-green-400'
              }`}>{result.similarity}% match</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}