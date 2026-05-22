import { useEffect, useState } from 'react'
export default function useMediaQuery(query) {
    const [matches, setMatches] = useState(false);


    useEffect(() => {
        const mediaQuery = window.matchMedia(query)
        setMatches(mediaQuery.matches)

        function screenSizeChange() {
            setMatches(mediaQuery.matches)
        }

        mediaQuery.addEventListener('change', screenSizeChange)

        return () => {
            mediaQuery.removeEventListener('change', screenSizeChange)

        }

    }, [query])

    return matches

}