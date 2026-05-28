import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import './App.css'

const ExamPage = lazy(() => import('./pages/ExamPage'))
const HomePage = lazy(() => import('./pages/HomePage'))
const ResultPage = lazy(() => import('./pages/ResultPage'))
const ReviewPage = lazy(() => import('./pages/ReviewPage'))
const VocabularyPage = lazy(() => import('./pages/VocabularyPage'))

export default function App() {
  return (
    <AppLayout>
      <Suspense fallback={<div className="route-loader">Loading practice room...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exam/:passageId" element={<ExamPage />} />
          <Route path="/vocabulary" element={<VocabularyPage />} />
          <Route path="/result/:passageId" element={<ResultPage />} />
          <Route path="/review/:passageId" element={<ReviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppLayout>
  )
}
