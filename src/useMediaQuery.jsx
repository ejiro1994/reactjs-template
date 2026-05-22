import { useEffect, useState } from 'react'
export default function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia(query)

        setMatches(mediaQuery.matches)

        function handleScreenSizeChange() {
            setMatches(mediaQuery.matches)
        }

        mediaQuery.addEventListener('change', handleScreenSizeChange)

        return () => {
            mediaQuery.removeEventListener('change', handleScreenSizeChange)

        }
    }, [query])


    return matches
}