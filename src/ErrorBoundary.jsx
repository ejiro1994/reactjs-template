import React from 'react'
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error', error, errorInfo)
  }

  handleTryAgain = () => {
    this.setState({ hasError: false })
    this.props.setCurrentPage('home')
  }

  render() {
    if (this.state.hasError) {
      return (
        <>
          <h1>Something went wrong.</h1>
          <button onClick={this.handleTryAgain}>Try again</button>
        </>
      )
    }

    return this.props.children
  }
}
