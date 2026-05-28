import { useMemo, useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { FaLanguage, FaVolumeUp } from 'react-icons/fa'
import { findVocabularyEntry } from '../data/vocabulary'

export default function QuickTranslator() {
  const [query, setQuery] = useState('')
  const entry = useMemo(() => findVocabularyEntry(query), [query])

  const speak = () => {
    if (!entry || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(entry.word))
  }

  return (
    <div className="quick-translator">
      <div className="quick-title">
        <FaLanguage />
        <span>Quick Translate</span>
      </div>
      <Form.Control
        aria-label="Quick translate word"
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type a word..."
        size="sm"
        value={query}
      />
      {query.trim() ? (
        <div className={`quick-result ${entry ? '' : 'empty'}`}>
          {entry ? (
            <>
              <div>
                <strong>{entry.word}</strong>
                <span dir="rtl">{entry.arabic}</span>
              </div>
              <Button
                aria-label={`Listen to ${entry.word}`}
                onClick={speak}
                size="sm"
                variant="outline-primary"
              >
                <FaVolumeUp />
              </Button>
            </>
          ) : (
            <span>No saved translation yet.</span>
          )}
        </div>
      ) : null}
    </div>
  )
}
