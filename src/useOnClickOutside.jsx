import { useEffect } from 'react'
export default function useOnClickOutside(ref, handleClick) {


    useEffect(() => {
        function handleClickOutside(e) {
            if (!ref.current) return
            if (!ref.current.contains(e.target)) {
                handleClick()
            }
        }

        window.addEventListener('click', handleClickOutside)

        return () => {
            window.removeEventListener('click', handleClickOutside)

        }
    }, [ref, handleClick])
}