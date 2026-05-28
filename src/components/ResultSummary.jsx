import { Card, Col, ProgressBar, Row } from 'react-bootstrap'

export default function ResultSummary({ result }) {
  return (
    <Card className="result-summary">
      <Card.Body>
        <div className="result-hero">
          <span>Final Score</span>
          <strong>{result.score}/{result.total}</strong>
          <ProgressBar now={result.percentage} />
        </div>
        <Row className="g-3">
          <Col md={3} xs={6}>
            <div className="stat-box">
              <span>Correct</span>
              <strong>{result.correct}</strong>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="stat-box danger">
              <span>Wrong</span>
              <strong>{result.wrong}</strong>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="stat-box">
              <span>Percentage</span>
              <strong>{result.percentage}%</strong>
            </div>
          </Col>
          <Col md={3} xs={6}>
            <div className="stat-box level">
              <span>Level</span>
              <strong>{result.level}</strong>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  )
}
