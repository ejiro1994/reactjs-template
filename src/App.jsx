import BrokenComponent from './BrokenComponent'
import ErrorBoundary from './ErrorBoundary'
function App() {
  return <ErrorBoundary><BrokenComponent/></ErrorBoundary>
}

export default App;
