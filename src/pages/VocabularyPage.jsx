import { useMemo, useState } from 'react'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { FaCopy, FaLanguage, FaSearch, FaStar, FaVolumeUp } from 'react-icons/fa'
import VocabularyResult from '../components/VocabularyResult'
import { findVocabularyEntry, vocabularyEntries } from '../data/vocabulary'

const FAVORITES_KEY = 'auept-vocab-favorites'
const RECENTS_KEY = 'auept-vocab-recents'

const readWords = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? []
  } catch {
    return []
  }
}

const saveWords = (key, words) => {
  localStorage.setItem(key, JSON.stringify(words))
}

export default function VocabularyPage() {
  const [query, setQuery] = useState('')
  const [selectedWord, setSelectedWord] = useState('adaptation')
  const [favorites, setFavorites] = useState(() => readWords(FAVORITES_KEY))
  const [recents, setRecents] = useState(() => readWords(RECENTS_KEY))
  const [copied, setCopied] = useState(false)

  const entry = useMemo(
    () => findVocabularyEntry(query) ?? findVocabularyEntry(selectedWord),
    [query, selectedWord],
  )

  const search = (word) => {
    const cleanWord = word.trim().toLowerCase()
    if (!cleanWord) return

    setQuery(cleanWord)
    setSelectedWord(cleanWord)

    const nextRecents = [
      cleanWord,
      ...recents.filter((recent) => recent !== cleanWord),
    ].slice(0, 8)
    setRecents(nextRecents)
    saveWords(RECENTS_KEY, nextRecents)
  }

  const copyEntry = async (item) => {
    const text = `${item.word}: ${item.arabic} - ${item.meaning}`
    await navigator.clipboard?.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  const toggleFavorite = (item) => {
    const exists = favorites.includes(item.word)
    const nextFavorites = exists
      ? favorites.filter((word) => word !== item.word)
      : [item.word, ...favorites]

    setFavorites(nextFavorites)
    saveWords(FAVORITES_KEY, nextFavorites)
  }

  const speak = (word) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(word))
  }

  const favoriteEntries = favorites
    .map((word) => findVocabularyEntry(word))
    .filter(Boolean)

  return (
    <Container fluid="xl" className="vocabulary-page">
      <div className="vocab-hero">
        <div>
          <span className="eyebrow">Vocabulary Translator</span>
          <h1>Word Translator</h1>
          <p>
            Search academic English words, study Arabic meanings, hear
            pronunciation, and save useful words for review.
          </p>
        </div>
        <div className="vocab-icon-card">
          <FaLanguage />
          <span>English</span>
          <strong>Arabic</strong>
        </div>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="translator-card">
            <Card.Body>
              <Form
                className="translator-search"
                onSubmit={(event) => {
                  event.preventDefault()
                  search(query)
                }}
              >
                <Form.Control
                  aria-label="Search English word"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search a word: adaptation, equity, resilience..."
                  value={query}
                />
                <Button type="submit">
                  <FaSearch /> Search
                </Button>
              </Form>

              {query.trim() && !findVocabularyEntry(query) ? (
                <Alert className="mt-3" variant="warning">
                  This word is not in the local academic dictionary yet. Try a
                  passage vocabulary word such as <strong>resilience</strong>,{' '}
                  <strong>equity</strong>, or <strong>consolidation</strong>.
                </Alert>
              ) : null}

              {copied ? (
                <Alert className="mt-3 mb-0" variant="success">
                  Translation copied.
                </Alert>
              ) : null}
            </Card.Body>
          </Card>

          <VocabularyResult
            entry={entry}
            isFavorite={entry ? favorites.includes(entry.word) : false}
            onCopy={copyEntry}
            onFavorite={toggleFavorite}
            onSpeak={speak}
          />
        </Col>

        <Col lg={4}>
          <Card className="vocab-side-card">
            <Card.Body>
              <h2>Recent Searches</h2>
              <div className="word-chip-list">
                {recents.length ? (
                  recents.map((word) => (
                    <button key={word} onClick={() => search(word)} type="button">
                      {word}
                    </button>
                  ))
                ) : (
                  <p>No recent searches yet.</p>
                )}
              </div>
            </Card.Body>
          </Card>

          <Card className="vocab-side-card">
            <Card.Body>
              <h2>Favorite Words</h2>
              <div className="favorite-list">
                {favoriteEntries.length ? (
                  favoriteEntries.map((item) => (
                    <div className="favorite-word" key={item.word}>
                      <button onClick={() => search(item.word)} type="button">
                        <FaStar /> {item.word}
                      </button>
                      <div>
                        <Button
                          aria-label={`Listen to ${item.word}`}
                          onClick={() => speak(item.word)}
                          size="sm"
                          variant="outline-primary"
                        >
                          <FaVolumeUp />
                        </Button>
                        <Button
                          aria-label={`Copy ${item.word}`}
                          onClick={() => copyEntry(item)}
                          size="sm"
                          variant="outline-primary"
                        >
                          <FaCopy />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>Save words to build a personal review list.</p>
                )}
              </div>
            </Card.Body>
          </Card>

          <Card className="vocab-side-card">
            <Card.Body>
              <h2>Academic Word Bank</h2>
              <div className="word-bank">
                {vocabularyEntries.slice(0, 18).map((item) => (
                  <button
                    key={item.word}
                    onClick={() => search(item.word)}
                    type="button"
                  >
                    {item.word}
                  </button>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}
