// AllTheBooks: la parte "intelligente" della pagina
// Componente a CLASSE perche' ha uno STATE (il suo quaderno):
//   - sort:     come sono ordinati i libri ('title', 'priceUp', 'priceDown')
//   - search:   il testo scritto nella casella "Cerca un libro"
//   - maxPrice: il valore scelto nella tendina "Prezzo massimo" ('' = Tutti)
// I libri arrivano da App tramite le PROPS: this.props.books
import { Component } from 'react'
import { Container, Row, Col, Form, Button, ButtonGroup } from 'react-bootstrap'
import SingleBook from './SingleBook'

class AllTheBooks extends Component {
  state = {
    sort: 'title',
    search: '',
    maxPrice: '',
  }

  // UN handler per TUTTI i campi (input controllati, lezione S9L3):
  // legge il name della casella e il suo value, e aggiorna quella chiave dello state
  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value })
  }

  render() {
    // 1. FILTRO: teniamo solo i libri che rispettano ricerca e prezzo
    const filteredBooks = this.props.books.filter((book) => {
      const matchSearch = book.title
        .toLowerCase()
        .includes(this.state.search.toLowerCase())
      const matchPrice =
        this.state.maxPrice === '' || Number(book.price) <= Number(this.state.maxPrice)
      return matchSearch && matchPrice
    })

    // 2. ORDINAMENTO: copiamo l'array con lo spread e poi lo ordiniamo
    const sortedBooks = [...filteredBooks].sort((a, b) => {
      if (this.state.sort === 'priceUp') return Number(a.price) - Number(b.price)
      if (this.state.sort === 'priceDown') return Number(b.price) - Number(a.price)
      return a.title.localeCompare(b.title)
    })

    // 3. DISEGNO
    return (
      <Container className="mt-4">
        {/* Ricerca + prezzo massimo: due INPUT CONTROLLATI (value + onChange) */}
        <Row className="mb-3 g-2">
          <Col md={8}>
            <Form.Group>
              <Form.Label>Cerca un libro</Form.Label>
              <Form.Control
                type="text"
                placeholder="Titolo..."
                name="search"
                value={this.state.search}
                onChange={this.handleChange}
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Prezzo massimo</Form.Label>
              <Form.Select
                name="maxPrice"
                value={this.state.maxPrice}
                onChange={this.handleChange}
              >
                <option value="">Tutti</option>
                <option value="10">Fino a 10 €</option>
                <option value="15">Fino a 15 €</option>
                <option value="20">Fino a 20 €</option>
                <option value="25">Fino a 25 €</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        {/* Bottoni di ordinamento: quello attivo e' scuro (variant "dark") */}
        <ButtonGroup className="mb-3">
          <Button
            variant={this.state.sort === 'title' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ sort: 'title' })}
          >
            Titolo
          </Button>
          <Button
            variant={this.state.sort === 'priceUp' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ sort: 'priceUp' })}
          >
            Prezzo ↑
          </Button>
          <Button
            variant={this.state.sort === 'priceDown' ? 'dark' : 'outline-dark'}
            onClick={() => this.setState({ sort: 'priceDown' })}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>

        {/* Contatore: quanti libri sono rimasti dopo il filtro */}
        <p className="text-secondary">{sortedBooks.length} libri trovati</p>

        {/* Griglia: 4 card per riga su schermo grande */}
        <Row className="g-3">
          {sortedBooks.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <SingleBook book={book} />
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default AllTheBooks
