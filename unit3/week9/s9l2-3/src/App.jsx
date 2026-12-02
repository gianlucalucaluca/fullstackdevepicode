// App: monta i componenti uno sotto l'altro
// e passa l'elenco dei libri ad AllTheBooks tramite la prop "books"
import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import AllTheBooks from './components/AllTheBooks'
import MyFooter from './components/MyFooter'
import fantasy from './data/fantasy.json'

function App() {
  return (
    <>
      <MyNav />
      <Welcome />
      <AllTheBooks books={fantasy} />
      <MyFooter />
    </>
  )
}

export default App
