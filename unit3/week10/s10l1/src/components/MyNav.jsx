// MyNav: la barra di navigazione scura in cima alla pagina
// Componente a FUNZIONE: non ha state, disegna sempre la stessa cosa
import { Navbar, Nav, Container } from 'react-bootstrap'

function MyNav() {
  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="md">
      <Container>
        <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">About</Nav.Link>
          <Nav.Link href="#">Browse</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default MyNav
