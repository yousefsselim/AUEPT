import { Card } from 'react-bootstrap'
import { getPassageVocabulary } from '../data/vocabulary'

export default function PassageVocabulary({ passageId, words: providedWords }) {
  const words = providedWords?.length
    ? providedWords
    : getPassageVocabulary(passageId)

  if (!words.length) return null

  return (
    <section className="passage-vocabulary">
      <div className="section-heading">
        <span>Vocabulary Support</span>
        <h2>Difficult Words</h2>
      </div>
      <div className="passage-vocab-grid">
        {words.map((entry) => (
          <Card className="passage-vocab-card" key={entry.word}>
            <Card.Body>
              <strong>{entry.word}</strong>
              <span>{entry.partOfSpeech}</span>
              <p dir="rtl">{entry.arabic}</p>
            </Card.Body>
          </Card>
        ))}
      </div>
    </section>
  )
}
