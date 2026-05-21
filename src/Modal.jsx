import { useRef, useState } from 'react'
import useOnClickOutside from './useOnClickOutside'
export default function Modal() {
    const ref = useRef(null)
    const [isOpen, setIsOpen] = useState(false)

    function handleClose() {
        setIsOpen(false)
    }

    useOnClickOutside(handleClose, ref)
    return (
        <>
            <button onClick={(e) =>{e.stopPropagation(); setIsOpen(true)}}>open modal</button>

            {isOpen && <div ref={ref} ><ul>
                <li>item</li>
                <li>item</li>
                <li>item</li>
            </ul></div>}
        </>

    );
}