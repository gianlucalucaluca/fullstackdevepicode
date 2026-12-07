// CommentArea: la colonna delle recensioni, SEMPRE visibile
// Componente a CLASSE perche' ha uno STATE:
//   - comments:  l'array delle recensioni scaricate
//   - isLoading: true mentre aspettiamo la risposta del server
//   - isError:   true se la fetch e' andata male
// Riceve dalle PROPS: this.props.asin = il libro selezionato (null = nessuno)
import { Component } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import CommentList from './CommentList'
import AddComment from './AddComment'
import { TOKEN, COMMENTS_URL } from '../config'

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: false,
    isError: false,
  }

  // Primo disegno: se c'e' gia' un libro selezionato scarichiamo le sue recensioni.
  // (componentDidUpdate al primo disegno NON parte)
  componentDidMount() {
    if (this.props.asin) {
      this.fetchComments()
    }
  }

  // Parte dopo OGNI aggiornamento. Il confronto con prevProps e' il "freno":
  // scarichiamo solo se e' cambiato il libro, altrimenti setState -> update -> setState... loop infinito
  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.fetchComments()
    }
  }

  // Scarica le recensioni del libro selezionato.
  // Arrow function: la passiamo anche ad AddComment, cosi' "this" resta CommentArea
  fetchComments = async () => {
    const asin = this.props.asin
    if (!asin) return // nessun libro selezionato: niente fetch con "null" nell'indirizzo

    this.setState({ isLoading: true, isError: false })
    try {
      const r = await fetch(COMMENTS_URL + asin, {
        headers: { Authorization: 'Bearer ' + TOKEN },
      })
      if (!r.ok) throw new Error('Errore ' + r.status)
      const data = await r.json()

      // Se nel frattempo l'utente ha cliccato un altro libro,
      // questa risposta e' vecchia: la scartiamo
      if (asin !== this.props.asin) return

      this.setState({ comments: data, isLoading: false })
    } catch (err) {
      console.log(err)
      this.setState({ isLoading: false, isError: true })
    }
  }

  render() {
    // Nessun libro selezionato: la sezione c'e' comunque, con un invito
    if (!this.props.asin) {
      return (
        <div className="bg-light rounded p-3">
          <h5>Recensioni</h5>
          <p className="text-secondary mb-0">
            Clicca su un libro per vedere le sue recensioni.
          </p>
        </div>
      )
    }

    return (
      <div className="bg-light rounded p-3">
        <h5>Recensioni</h5>

        {this.state.isLoading && (
          <div className="text-center my-3">
            <Spinner animation="border" variant="secondary" />
          </div>
        )}

        {this.state.isError && (
          <Alert variant="danger">Impossibile caricare le recensioni.</Alert>
        )}

        {!this.state.isLoading && !this.state.isError && (
          <CommentList comments={this.state.comments} />
        )}

        {/* Il form usa l'asin selezionato per salvare la recensione.
            onCommentAdded: altro "campanello", dopo il salvataggio ricarichiamo la lista */}
        <AddComment asin={this.props.asin} onCommentAdded={this.fetchComments} />
      </div>
    )
  }
}

export default CommentArea
