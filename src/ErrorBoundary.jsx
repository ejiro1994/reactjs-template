import { Component } from 'react'
export default class ErrorBoundary extends Component {


    constructor(props) {
        super(props)
        this.state = {
            hasError: false,
            message: ''
        }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, message: error.message }
    }

    componentDidCatch(error, info) {
        console.error('there was an error')
    }


    render() {
        if (this.state.hasError) {
            return <div>this is a fallback {this.state.message}</div>
        }

        return this.props.children
    }
}