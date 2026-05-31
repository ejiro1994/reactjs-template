import { useEffect, useState } from 'react'
export default function useMediaQuery(query) {

    const [matches, setMatches] = useState(false)

    useEffect(() => {

        const matchQuery = window.matchMedia(query)
        setMatches(matchQuery.matches)

        function handleScreenSizeChange() {
            setMatches(matchQuery.matches)
        }

        matchQuery.addEventListener('change', handleScreenSizeChange)

        return () => {
            matchQuery.removeEventListener('change', handleScreenSizeChange)

        }


    }, [query])

    return matches
}