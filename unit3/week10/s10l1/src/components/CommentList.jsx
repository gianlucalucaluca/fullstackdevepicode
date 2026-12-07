// CommentList: l'elenco delle recensioni
// Componente a FUNZIONE: riceve l'array dalle props e lo disegna
import { ListGroup } from 'react-bootstrap'

function CommentList(props) {
  if (props.comments.length === 0) {
    return <p className="text-secondary">Nessuna recensione per questo libro.</p>
  }

  return (
    <ListGroup className="mb-3">
      {props.comments.map((c) => (
        <ListGroup.Item key={c._id}>
          {/* rate da 1 a 5: ripetiamo la stella piena tante volte quanto il voto */}
          <div className="text-warning">
            {'★'.repeat(Number(c.rate))}
            <span className="text-secondary">{'☆'.repeat(5 - Number(c.rate))}</span>
          </div>
          <div>{c.comment}</div>
          <small className="text-secondary">{c.author}</small>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList
