const SESSION_PREFIX = 'auept-session-'
const RESULT_PREFIX = 'auept-result-'

const readJson = (key) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch {
    return null
  }
}

export const getSession = (passageId) => readJson(`${SESSION_PREFIX}${passageId}`)

export const saveSession = (passageId, session) => {
  localStorage.setItem(`${SESSION_PREFIX}${passageId}`, JSON.stringify(session))
}

export const clearSession = (passageId) => {
  localStorage.removeItem(`${SESSION_PREFIX}${passageId}`)
}

export const getResult = (passageId) => readJson(`${RESULT_PREFIX}${passageId}`)

export const saveResult = (passageId, result) => {
  localStorage.setItem(`${RESULT_PREFIX}${passageId}`, JSON.stringify(result))
  clearSession(passageId)
}
