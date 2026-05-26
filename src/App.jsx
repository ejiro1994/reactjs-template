import ErrorBoundary from './ErrorBoundary'
import BrokenComponent from './BrokenComponent'
function App() {
  return <ErrorBoundary><BrokenComponent/></ErrorBoundary>
}

export default App;
