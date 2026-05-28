import { useEffect, useMemo, useState } from 'react'
import { Alert, Button, Container } from 'react-bootstrap'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import PassageVocabulary from '../components/PassageVocabulary'
import QuestionCard from '../components/QuestionCard'
import QuestionPanel from '../components/QuestionPanel'
import QuickTranslator from '../components/QuickTranslator'
import { passages } from '../data/passages'
import { buildResult, createExamSession } from '../utils/exam'
import { getSession, saveResult, saveSession } from '../utils/storage'

export default function ExamPage() {
  const { passageId } = useParams()
  const navigate = useNavigate()
  const passage = passages.find((item) => item.id === passageId)

  const initialSession = useMemo(() => {
    if (!passage) return null
    const saved = getSession(passage.id)
    return saved ?? createExamSession(passage)
  }, [passage])

  const [session, setSession] = useState(initialSession)

  useEffect(() => {
    if (passage && session) {
      saveSession(passage.id, session)
    }
  }, [passage, session])

  if (!passage || !session) {
    return <Navigate to="/" replace />
  }

  const answeredCount = Object.keys(session.answers).length

  const persistSession = (nextSession) => {
    setSession(nextSession)
    saveSession(passage.id, nextSession)
  }

  const finishExam = () => {
    const result = buildResult(passage, session)
    saveResult(passage.id, result)
    navigate(`/result/${passage.id}`)
  }

  const handleAnswer = (question, selectedOptionId) => {
    if (session.answers[question.id]) return

    persistSession({
      ...session,
      answers: {
        ...session.answers,
        [question.id]: {
          correctOptionId: question.correctOptionId,
          isCorrect: selectedOptionId === question.correctOptionId,
          selectedOptionId,
        },
      },
    })
  }

  return (
    <Container fluid="xl" className="exam-page">
      <div className="exam-heading">
        <div>
          <span className="eyebrow">{passage.examType} Practice</span>
          <h1>{passage.title}</h1>
          <p>{passage.summary}</p>
        </div>
        <Button as={Link} to="/" variant="outline-primary">
          Passage Library
        </Button>
      </div>

      <div className="exam-layout">
        <article className="reading-pane">
          <div className="reading-meta">
            <span>{passage.wordCount} words</span>
            <span>{passage.difficulty}</span>
          </div>
          {passage.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <PassageVocabulary passageId={passage.id} words={passage.vocabulary} />
        </article>

        <section className="questions-pane">
          <QuestionPanel
            answeredCount={answeredCount}
            answers={session.answers}
            onFinish={finishExam}
            onTimeUp={finishExam}
            questions={session.questions}
            startedAt={session.startedAt}
            timeLimit={passage.minutes}
          />
          {answeredCount === 0 ? (
            <Alert variant="info" className="exam-tip">
              Select an answer to see instant correction. Questions and answers
              are shuffled for each new attempt.
            </Alert>
          ) : null}
          {session.questions.map((question, index) => (
            <QuestionCard
              answer={session.answers[question.id]}
              index={index}
              key={question.id}
              onAnswer={handleAnswer}
              question={question}
            />
          ))}
        </section>
      </div>
      <QuickTranslator />
    </Container>
  )
}
