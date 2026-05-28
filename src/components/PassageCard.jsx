import { Badge, Button, Card, ProgressBar } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaClock, FaListCheck } from 'react-icons/fa6'
import { getResult } from '../utils/storage'

export default function PassageCard({ passage }) {
  const result = getResult(passage.id)

  return (
    <Card className="passage-card h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start gap-3">
          <Badge bg={passage.examType === 'AUEPT' ? 'primary' : 'success'}>
            {passage.examType}
          </Badge>
          <span className="difficulty">{passage.difficulty}</span>
        </div>
        <div className="passage-number">
          Passage {passage.passageNumber} · {passage.category}
        </div>
        <Card.Title>{passage.title}</Card.Title>
        <Card.Text>{passage.summary}</Card.Text>
        <div className="card-meta">
          <span>
            <FaClock /> {passage.minutes} min
          </span>
          <span>
            <FaListCheck /> {passage.questions.length} questions
          </span>
        </div>
        {result ? (
          <div className="saved-result">
            <span>Last score</span>
            <strong>{result.percentage}%</strong>
            <ProgressBar now={result.percentage} />
          </div>
        ) : null}
      </Card.Body>
      <Card.Footer>
        <Button as={Link} to={`/exam/${passage.id}`} className="w-100">
          Start Practice <FaArrowRight />
        </Button>
      </Card.Footer>
    </Card>
  )
}
