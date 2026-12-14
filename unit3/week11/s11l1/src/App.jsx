import { Routes, Route, Link } from 'react-router-dom'
import MainSearch from './MainSearch'
import Favourites from './Favourites'

const App = () => {
  return (
    <div>
      <nav>
        <Link to="/">Cerca</Link> | <Link to="/favourites">Preferiti</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MainSearch />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </div>
  )
}

export default App
