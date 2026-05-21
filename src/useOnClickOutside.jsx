import { useEffect } from 'react'
export default function useOnClickOutside(handleClick, ref) {

    useEffect(() => {


        function handleOutsideClick(event) {
            if (!ref.current) return
            if (!ref.current.contains(event.target)) {
                handleClick()
            }
        }

        window.addEventListener('click', handleOutsideClick)


        return () => {
            window.removeEventListener('click', handleOutsideClick)
        }
    }, [handleClick])


}