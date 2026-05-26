import { Component } from 'react'

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            errorMessage: error.message

        }
    }

    componentDidCatch(error, info) {
        console.error(error.message, info.componentStack)
    }

    handleTryAgain = () => {
        this.setState({
            hasError: false,
            errorMessage: null
        })
    }

    render() {
        if (this.state.hasError) return <div>fallback component<button onClick={this.handleTryAgain}>Try again</button></div>
        return this.props.children
    }
}