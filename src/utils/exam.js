const shuffle = (items) => {
  const copy = [...items]

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]]
  }

  return copy
}

export const createExamSession = (passage) => ({
  answers: {},
  passageId: passage.id,
  questions: shuffle(
    passage.questions.map((question) => ({
      ...question,
      options: shuffle(question.options),
    })),
  ),
  startedAt: Date.now(),
})

const getLevel = (percentage) => {
  if (percentage >= 90) return 'Advanced'
  if (percentage >= 75) return 'Upper Intermediate'
  if (percentage >= 60) return 'Intermediate'
  if (percentage >= 45) return 'Developing'
  return 'Needs Practice'
}

export const buildResult = (passage, session) => {
  const questions = session.questions.map((question) => {
    const answer = session.answers[question.id]
    const selectedOption = question.options.find(
      (option) => option.id === answer?.selectedOptionId,
    )
    const correctOption = question.options.find(
      (option) => option.id === question.correctOptionId,
    )

    return {
      correctText: correctOption?.text,
      explanation: question.explanation,
      id: question.id,
      isCorrect: Boolean(answer?.isCorrect),
      prompt: question.prompt,
      selectedText: selectedOption?.text,
    }
  })

  const correct = questions.filter((question) => question.isCorrect).length
  const total = passage.questions.length
  const percentage = Math.round((correct / total) * 100)

  return {
    correct,
    finishedAt: Date.now(),
    level: getLevel(percentage),
    percentage,
    questions,
    score: correct,
    total,
    wrong: total - correct,
  }
}
