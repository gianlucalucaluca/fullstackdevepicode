import { useSelector } from 'react-redux'
import Job from './Job'

const Favourites = () => {
  const list = useSelector((state) => state.favourites.list)

  return (
    <div>
      <h1>Preferiti</h1>
      {list.length === 0 && <p>Nessun preferito</p>}
      {list.map((job) => (
        <Job key={job._id} job={job} />
      ))}
    </div>
  )
}

export default Favourites
