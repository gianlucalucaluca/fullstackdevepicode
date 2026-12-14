import { useState } from 'react'
import Job from './Job'

const URL = 'https://strive-benchmark.herokuapp.com/api/jobs?search='

const MainSearch = () => {
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch(URL + query + '&limit=20')
    const json = await res.json()
    setJobs(json.data)
  }

  return (
    <div>
      <h1>Ricerca lavori remoti</h1>
      <form onSubmit={handleSubmit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit">Cerca</button>
      </form>
      {jobs.map((job) => (
        <Job key={job._id} job={job} />
      ))}
    </div>
  )
}

export default MainSearch
