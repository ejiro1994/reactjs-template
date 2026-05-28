import { Suspense, useState, lazy } from 'react'
import ErrorBoundary from './ErrorBoundary'
const Home = lazy(() => import('./Home'))
const Dashboard = lazy(() => import('./Dashboard'))
const Settings = lazy(() => import('./Settings'))

function App() {
  const [currentPage, setCurrentPage] = useState('initial')

  return (
    <div>
      <button onClick={() => setCurrentPage('home')}>Home</button>
      <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
      <button onClick={() => setCurrentPage('settings')}>Settings</button>
      <ErrorBoundary setCurrentPage={setCurrentPage}>
        <Suspense fallback={<h1>Loading...</h1>}>
          {currentPage === 'home' && <Home />}
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'settings' && <Settings />}
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default App
