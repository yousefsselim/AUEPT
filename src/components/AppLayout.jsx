import { useEffect, useState } from 'react'
import { Container, Form, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import { FaBookOpen, FaHome, FaLanguage, FaMoon, FaSun } from 'react-icons/fa'

const THEME_KEY = 'auept-theme'

export default function AppLayout({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(THEME_KEY) === 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light')
  }, [darkMode])

  return (
    <div className="app-shell">
      <Navbar expand="lg" className="app-navbar" sticky="top">
        <Container fluid="xl">
          <Navbar.Brand as={Link} to="/" className="brand-mark">
            <span className="brand-icon">
              <FaBookOpen />
            </span>
            <span>
              AUEPT Reading Lab
              <small>TOEFL and academic practice</small>
            </span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navigation" />
          <Navbar.Collapse id="main-navigation">
            <Nav className="ms-auto align-items-lg-center gap-lg-2">
              <Nav.Link as={NavLink} to="/">
                Passage Library
              </Nav.Link>
              <Nav.Link as={NavLink} to="/vocabulary">
                Vocabulary
              </Nav.Link>
              <div className="theme-toggle">
                <FaSun aria-hidden="true" />
                <Form.Check
                  type="switch"
                  id="dark-mode"
                  checked={darkMode}
                  onChange={() => setDarkMode((value) => !value)}
                  aria-label="Toggle dark mode"
                />
                <FaMoon aria-hidden="true" />
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <aside className="side-rail" aria-label="Sidebar navigation">
        <NavLink aria-label="Passage Library" to="/">
          <FaHome />
        </NavLink>
        <NavLink aria-label="Vocabulary" to="/vocabulary">
          <FaLanguage />
        </NavLink>
      </aside>
      <main>{children}</main>
    </div>
  )
}
