import { Badge, Button, Card, Container } from 'react-bootstrap'
import { Link, Navigate, useParams } from 'react-router-dom'
import { passages } from '../data/passages'
import { getResult } from '../utils/storage'

export default function ReviewPage() {
  const { passageId } = useParams()
  const passage = passages.find((item) => item.id === passageId)
  const result = passage ? getResult(passage.id) : null

  if (!passage || !result) {
    return <Navigate to="/" replace />
  }

  return (
    <Container fluid="xl" className="review-page">
      <div className="exam-heading">
        <div>
          <span className="eyebrow">Review Mode</span>
          <h1>{passage.title}</h1>
          <p>Compare your answers with the correct answer and explanation.</p>
        </div>
        <Button as={Link} to={`/result/${passage.id}`} variant="outline-primary">
          Result Summary
        </Button>
      </div>
      <div className="review-list">
        {result.questions.map((question, index) => (
          <Card className="review-card" key={question.id}>
            <Card.Body>
              <div className="d-flex justify-content-between gap-3">
                <span className="question-kicker">Question {index + 1}</span>
                <Badge bg={question.isCorrect ? 'success' : 'danger'}>
                  {question.isCorrect ? 'Correct' : 'Wrong'}
                </Badge>
              </div>
              <h2>{question.prompt}</h2>
              <p>
                Your answer:{' '}
                <strong>{question.selectedText ?? 'Not answered'}</strong>
              </p>
              <p>
                Correct answer: <strong>{question.correctText}</strong>
              </p>
              <p className="explanation">{question.explanation}</p>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  )
}
