import { useSelector, useDispatch } from 'react-redux'
import { addFavourite, removeFavourite } from './favouritesSlice'

const Job = ({ job }) => {
  const list = useSelector((state) => state.favourites.list)
  const dispatch = useDispatch()
  const isFav = list.some((fav) => fav._id === job._id)

  return (
    <div className="job">
      <a href={job.url} target="_blank">{job.title}</a> · {job.company_name}
      {isFav ? (
        <button onClick={() => dispatch(removeFavourite(job._id))}>Rimuovi ★</button>
      ) : (
        <button onClick={() => dispatch(addFavourite(job))}>Aggiungi ☆</button>
      )}
    </div>
  )
}

export default Job
