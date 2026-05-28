import { Button, Container } from 'react-bootstrap'
import { Link, Navigate, useParams } from 'react-router-dom'
import { FaRotateRight } from 'react-icons/fa6'
import ResultSummary from '../components/ResultSummary'
import { passages } from '../data/passages'
import { clearSession, getResult } from '../utils/storage'

export default function ResultPage() {
  const { passageId } = useParams()
  const passage = passages.find((item) => item.id === passageId)
  const result = passage ? getResult(passage.id) : null

  if (!passage || !result) {
    return <Navigate to="/" replace />
  }

  const restart = () => {
    clearSession(passage.id)
  }

  return (
    <Container fluid="xl" className="result-page">
      <div className="section-heading centered">
        <span>{passage.title}</span>
        <h1>Exam Result</h1>
      </div>
      <ResultSummary result={result} />
      <div className="result-actions">
        <Button as={Link} to={`/review/${passage.id}`} variant="primary">
          Review Answers
        </Button>
        <Button
          as={Link}
          onClick={restart}
          to={`/exam/${passage.id}`}
          variant="outline-primary"
        >
          <FaRotateRight /> New Attempt
        </Button>
        <Button as={Link} to="/" variant="outline-secondary">
          Back to Library
        </Button>
      </div>
    </Container>
  )
}
