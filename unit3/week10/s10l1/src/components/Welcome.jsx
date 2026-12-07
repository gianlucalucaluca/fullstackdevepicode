// Welcome: il riquadro grigio chiaro con il titolo della pagina
import { Container } from 'react-bootstrap'

function Welcome() {
  return (
    <Container className="mt-3">
      <div className="bg-light rounded text-center p-5">
        <h1 className="fw-light">Benvenuti in EpiBooks!</h1>
        <p className="lead mb-0">Il catalogo dei libri fantasy</p>
      </div>
    </Container>
  )
}

export default Welcome
