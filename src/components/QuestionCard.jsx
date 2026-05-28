import { Card } from 'react-bootstrap'
import { FaCheck, FaXmark } from 'react-icons/fa6'

export default function QuestionCard({ answer, index, onAnswer, question }) {
  const selected = answer?.selectedOptionId
  const isAnswered = Boolean(selected)

  return (
    <Card className="question-card" id={`question-${question.id}`}>
      <Card.Body>
        <div className="question-kicker">Question {index + 1}</div>
        <Card.Title>{question.prompt}</Card.Title>
        <div className="options-grid">
          {question.options.map((option) => {
            const isSelected = selected === option.id
            const isCorrect = option.id === question.correctOptionId
            const stateClass = isAnswered
              ? isCorrect
                ? 'is-correct'
                : isSelected
                  ? 'is-wrong'
                  : ''
              : ''

            return (
              <button
                className={`answer-option ${stateClass}`}
                disabled={isAnswered}
                key={option.id}
                onClick={() => onAnswer(question, option.id)}
                type="button"
              >
                <span>{option.text}</span>
                {isAnswered && isCorrect ? <FaCheck /> : null}
                {isAnswered && isSelected && !isCorrect ? <FaXmark /> : null}
              </button>
            )
          })}
        </div>
        {isAnswered && selected !== question.correctOptionId ? (
          <div className="correction-note">
            Correct answer:{' '}
            <strong>
              {
                question.options.find(
                  (option) => option.id === question.correctOptionId,
                )?.text
              }
            </strong>
          </div>
        ) : null}
        {isAnswered && question.explanation ? (
          <p className="explanation">{question.explanation}</p>
        ) : null}
      </Card.Body>
    </Card>
  )
}
