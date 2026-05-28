import { useMemo, useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import PassageCard from '../components/PassageCard'
import { difficultyFilters, passageCategories, passages } from '../data/passages'

const PAGE_SIZE = 25

export default function HomePage() {
  const [activePage, setActivePage] = useState(1)
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [query, setQuery] = useState('')

  const filteredPassages = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return passages.filter((passage) => {
      const matchesQuery =
        !normalizedQuery ||
        passage.title.toLowerCase().includes(normalizedQuery) ||
        passage.topic.toLowerCase().includes(normalizedQuery) ||
        passage.difficulty.toLowerCase().includes(normalizedQuery)
      const matchesCategory = category === 'All' || passage.category === category
      const matchesDifficulty =
        difficulty === 'All' || passage.difficulty === difficulty

      return matchesQuery && matchesCategory && matchesDifficulty
    })
  }, [category, difficulty, query])

  const pageCount = Math.max(1, Math.ceil(filteredPassages.length / PAGE_SIZE))
  const safePage = Math.min(activePage, pageCount)
  const pageStart = (safePage - 1) * PAGE_SIZE
  const currentPassages = filteredPassages.slice(pageStart, pageStart + PAGE_SIZE)

  const updateFilter = (setter) => (value) => {
    setter(value)
    setActivePage(1)
  }

  return (
    <>
      <section className="home-hero">
        <Container fluid="xl">
          <div className="hero-content">
            <div>
              <span className="eyebrow">Academic Reading Practice</span>
              <h1>AUEPT and TOEFL reading exams with instant correction.</h1>
              <p>
                Practice realistic university-level passages, answer timed MCQs,
                review explanations, and track progress directly in your browser.
              </p>
            </div>
            <div className="hero-score-card">
              <span>Library</span>
              <strong>100</strong>
              <small>full reading passages</small>
            </div>
          </div>
        </Container>
      </section>
      <Container fluid="xl" className="py-5">
        <div className="section-heading">
          <span>Choose a passage</span>
          <h2>Practice Library</h2>
        </div>

        <div className="library-toolbar">
          <Form.Control
            aria-label="Search passages"
            onChange={(event) => updateFilter(setQuery)(event.target.value)}
            placeholder="Search by title, topic, or difficulty..."
            value={query}
          />
          <Form.Select
            aria-label="Filter by category"
            onChange={(event) => updateFilter(setCategory)(event.target.value)}
            value={category}
          >
            <option>All</option>
            {passageCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Form.Select>
          <Form.Select
            aria-label="Filter by difficulty"
            onChange={(event) => updateFilter(setDifficulty)(event.target.value)}
            value={difficulty}
          >
            <option>All</option>
            {difficultyFilters.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </Form.Select>
        </div>

        <div className="library-summary">
          <span>
            Showing {currentPassages.length ? pageStart + 1 : 0}-
            {pageStart + currentPassages.length} of {filteredPassages.length}
          </span>
          <strong>Page {safePage} of {pageCount}</strong>
        </div>

        <Row className="g-4 passage-grid" key={safePage}>
          {currentPassages.map((passage) => (
            <Col key={passage.id} xl={3} lg={4} md={6}>
              <PassageCard passage={passage} />
            </Col>
          ))}
        </Row>

        <nav className="library-pagination" aria-label="Passage pagination">
          <Button
            disabled={safePage === 1}
            onClick={() => setActivePage((page) => Math.max(1, page - 1))}
            variant="outline-primary"
          >
            Previous
          </Button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            (page) => (
              <Button
                className={page === safePage ? 'active-page' : ''}
                key={page}
                onClick={() => setActivePage(page)}
                variant={page === safePage ? 'primary' : 'outline-primary'}
              >
                {page}
              </Button>
            ),
          )}
          <Button
            disabled={safePage === pageCount}
            onClick={() => setActivePage((page) => Math.min(pageCount, page + 1))}
            variant="outline-primary"
          >
            Next
          </Button>
        </nav>
      </Container>
    </>
  )
}
