// SingleBook: UNA card di UN libro
// Componente a FUNZIONE: non ha state, riceve tutto dalle PROPS
//   - props.book      il libro da disegnare
//   - props.selected  true se questa card e' quella selezionata (lo decide il padre)
//   - props.onSelect  il "campanello": funzione del padre da chiamare al click
import { Card } from 'react-bootstrap'

function SingleBook(props) {
  return (
    <Card
      // bordo rosso spesso solo se e' la card selezionata
      className={props.selected ? 'h-100 border-danger border-3' : 'h-100'}
      style={{ cursor: 'pointer' }}
      // al click il figlio "suona il campanello" e manda al padre il suo asin
      onClick={() => props.onSelect(props.book.asin)}
    >
      <Card.Img variant="top" src={props.book.img} alt={props.book.title} />
      <Card.Body>
        <Card.Text className="mb-2">{props.book.title}</Card.Text>
        {/* prezzo con 2 decimali e la virgola: 11.96 -> "11,96 €" */}
        <Card.Text>{Number(props.book.price).toFixed(2).replace('.', ',')} €</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default SingleBook
