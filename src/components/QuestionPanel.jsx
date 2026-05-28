import { Button, ProgressBar } from 'react-bootstrap'
import { FaFlagCheckered } from 'react-icons/fa6'
import Timer from './Timer'

export default function QuestionPanel({
  answeredCount,
  answers,
  onFinish,
  onTimeUp,
  questions,
  startedAt,
  timeLimit,
}) {
  const progress = Math.round((answeredCount / questions.length) * 100)

  return (
    <aside className="question-panel">
      <Timer
        startedAt={startedAt}
        timeLimit={timeLimit}
        onTimeUp={onTimeUp}
      />
      <div className="panel-block">
        <div className="d-flex justify-content-between">
          <span>Progress</span>
          <strong>{progress}%</strong>
        </div>
        <ProgressBar now={progress} />
      </div>
      <div className="question-jump-grid">
        {questions.map((question, index) => (
          <a
            className={answers[question.id] ? 'answered' : ''}
            href={`#question-${question.id}`}
            key={question.id}
          >
            {index + 1}
          </a>
        ))}
      </div>
      <Button
        className="finish-button"
        disabled={answeredCount === 0}
        onClick={onFinish}
      >
        <FaFlagCheckered /> Finish Exam
      </Button>
    </aside>
  )
}
