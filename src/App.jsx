import { lazy, Suspense, useState } from 'react'
import ErrorBoundary from './ErrorBoundary'
const Profile = lazy(() => import('./Profile'))
const Cart = lazy(() => import('./Cart'))
const Admin = lazy(() => import('./Admin'))
function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  return (
    <ErrorBoundary>
      <div>
        <button onClick={() => setCurrentView('profile')}>Show Profile</button>
        <button onClick={() => setCurrentView('cart')}>Show Cart</button>
        <button onClick={() => setCurrentView('admin')}>Show Admin</button>
        <Suspense fallback={<div>Loading...</div>}>
          {currentView === 'profile' && <Profile />}
          {currentView === 'cart' && <Cart />}
          {currentView === 'admin' && <Admin />}
        </Suspense>
      </div>
    </ErrorBoundary>
  )
}

export default App
