// AllTheBooks: la parte "intelligente" della pagina
// Componente a CLASSE perche' ha uno STATE (il suo quaderno):
//   - sort:         come sono ordinati i libri ('title', 'priceUp', 'priceDown')
//   - search:       il testo scritto nella casella "Cerca un libro"
//   - maxPrice:     il valore scelto nella tendina "Prezzo massimo" ('' = Tutti)
//   - selectedAsin: l'asin del libro cliccato (null = nessuno)          <- NUOVO S10L1
// selectedAsin vive QUI perche' AllTheBooks e' l'ANTENATO COMUNE
// di SingleBook (che lo cambia) e CommentArea (che lo usa): ELEVAZIONE DELLO STATO
import { Component } from 'react'
import { Container, Row, Col, Form, Button, ButtonGroup } from 'react-bootstrap'
import SingleBook from './SingleBook'
import CommentArea from './CommentArea'

class AllTheBooks extends Component {
  state = {
    sort: 'title',
    search: '',
    maxPrice: '',
    selectedAsin: null,
  }

  // UN handler per TUTTI i campi (input controllati, lezione S9L3)
  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value })
  }

  // Il "campanello" che passiamo a ogni SingleBook:
  // il figlio lo chiama con l'asin del libro cliccato e qui aggiorniamo lo state.
  // Arrow function: cosi' "this" resta AllTheBooks anche quando la chiama il figlio
  selectBook = (asin) => {
    this.setState({ selectedAsin: asin })
  }

  render() {
    // 1. FILTRO
    const filteredBooks = this.props.books.filter((book) => {
      const matchSearch = book.title
        .toLowerCase()
        .includes(this.state.search.toLowerCase())
      const matchPrice =
        this.state.maxPrice === '' || Number(book.price) <= Number(this.state.maxPrice)
      return matchSearch && matchPrice
    })

    // 2. ORDINAMENTO
    const sortedBooks = [...filteredBooks].sort((a, b) => {
      if (this.state.sort === 'priceUp') return Number(a.price) - Number(b.price)
      if (this.state.sort === 'priceDown') return Number(b.price) - Number(a.price)
      return a.title.localeCompare(b.title)
    })

    // 3. DISEGNO
    return (
      <Container className="mt-4">
        {/* Ricerca + prezzo massimo */}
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

        {/* Bottoni di ordinamento */}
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

        <p className="text-secondary">{sortedBooks.length} libri trovati</p>

        {/* NUOVO S10L1: schermo diviso. Libri a sinistra, recensioni a destra */}
        <Row>
          {/* Colonna sinistra: la griglia dei libri */}
          <Col md={8}>
            <Row className="g-3">
              {sortedBooks.map((book) => (
                <Col xs={12} sm={6} lg={4} key={book.asin}>
                  <SingleBook
                    book={book}
                    selected={this.state.selectedAsin === book.asin}
                    onSelect={this.selectBook}
                  />
                </Col>
              ))}
            </Row>
          </Col>

          {/* Colonna destra: le recensioni, SEMPRE visibili.
              sticky-top: restano ferme in alto mentre si scorre la lista */}
          <Col md={4}>
            <div className="sticky-top pt-2">
              <CommentArea asin={this.state.selectedAsin} />
            </div>
          </Col>
        </Row>
      </Container>
    )
  }
}

export default AllTheBooks
