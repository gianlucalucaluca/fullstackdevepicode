// SingleBook: UNA card di UN libro
// Componente a FUNZIONE che riceve il libro dalle PROPS
// (chi lo usa scrive <SingleBook book={...} /> e qui lo leggiamo con props.book)
import { Card } from 'react-bootstrap'

function SingleBook(props) {
  return (
    <Card className="h-100">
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
