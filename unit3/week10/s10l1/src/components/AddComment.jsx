// AddComment: il form per scrivere una nuova recensione
// Componente a CLASSE perche' ha uno STATE (input controllati):
//   - comment:   il testo scritto
//   - rate:      il voto scelto (da '1' a '5')
//   - isSending: true mentre il server salva
//   - message:   testo di conferma o di errore sotto il bottone
// Riceve dalle PROPS:
//   - this.props.asin            il libro selezionato: diventa l'elementId della recensione
//   - this.props.onCommentAdded  funzione di CommentArea per ricaricare la lista
import { Component } from 'react'
import { Form, Button } from 'react-bootstrap'
import { TOKEN, COMMENTS_URL } from '../config'

class AddComment extends Component {
  state = {
    comment: '',
    rate: '1',
    isSending: false,
    message: '',
  }

  // Quando cambia libro, puliamo il messaggio rimasto dal libro precedente
  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.setState({ message: '' })
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value })
  }

  handleSubmit = async (e) => {
    e.preventDefault() // niente ricarica della pagina

    this.setState({ isSending: true, message: '' })
    try {
      const r = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + TOKEN,
        },
        body: JSON.stringify({
          comment: this.state.comment,
          rate: Number(this.state.rate),
          elementId: this.props.asin, // l'id del libro SELEZIONATO ADESSO
        }),
      })
      if (!r.ok) throw new Error('Errore ' + r.status)

      // salvata: svuotiamo il form e chiediamo a CommentArea di ricaricare
      this.setState({ comment: '', rate: '1', isSending: false, message: 'Recensione salvata!' })
      this.props.onCommentAdded()
    } catch (err) {
      console.log(err)
      this.setState({ isSending: false, message: 'Errore nel salvataggio, riprova.' })
    }
  }

  render() {
    return (
      <Form onSubmit={this.handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>La tua recensione</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="comment"
            value={this.state.comment}
            onChange={this.handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Voto</Form.Label>
          <Form.Select name="rate" value={this.state.rate} onChange={this.handleChange}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="dark" disabled={this.state.isSending}>
          {this.state.isSending ? 'Invio...' : 'Invia'}
        </Button>

        {this.state.message && <p className="mt-2 mb-0 small">{this.state.message}</p>}
      </Form>
    )
  }
}

export default AddComment
