import { Badge, Button, Card } from 'react-bootstrap'
import { FaCopy, FaStar, FaVolumeUp } from 'react-icons/fa'

export default function VocabularyResult({
  entry,
  isFavorite,
  onCopy,
  onFavorite,
  onSpeak,
}) {
  if (!entry) return null

  return (
    <Card className="vocab-result-card">
      <Card.Body>
        <div className="vocab-result-head">
          <div>
            <span className="eyebrow">English to Arabic</span>
            <h2>{entry.word}</h2>
            <p>{entry.pronunciation}</p>
          </div>
          <div className="vocab-actions">
            <Button
              aria-label={`Listen to ${entry.word}`}
              onClick={() => onSpeak(entry.word)}
              variant="outline-primary"
            >
              <FaVolumeUp />
            </Button>
            <Button
              aria-label="Copy translation"
              onClick={() => onCopy(entry)}
              variant="outline-primary"
            >
              <FaCopy />
            </Button>
            <Button
              aria-label="Save favorite word"
              className={isFavorite ? 'favorite-active' : ''}
              onClick={() => onFavorite(entry)}
              variant="outline-primary"
            >
              <FaStar />
            </Button>
          </div>
        </div>

        <div className="translation-line" dir="rtl">
          {entry.arabic}
        </div>

        <div className="vocab-detail-grid">
          <div>
            <span>Meaning</span>
            <strong>{entry.meaning}</strong>
          </div>
          <div>
            <span>Part of speech</span>
            <Badge bg="success">{entry.partOfSpeech}</Badge>
          </div>
        </div>

        <div className="example-box">
          <span>Example</span>
          <p>{entry.example}</p>
        </div>
      </Card.Body>
    </Card>
  )
}
