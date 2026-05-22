import {useRef, useState} from 'react'
import useOnClickOutside from './useOnClickOutside'
export default function Popover() {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null)

    function handleClick(e){
        e.stopPropagation()
        setIsOpen(true)
    }

    function handleClose(){
        setIsOpen(false)
    }

    useOnClickOutside(ref,handleClose)

  return (
    <div>
        <button onClick={(e) => handleClick(e)}>Open popover</button>
        {isOpen && <ul ref={ref} style={{border: 'solid 1px red'}}>
                <li>list item</li>
                <li>list item</li>
                <li>list item</li>
            </ul>}
    </div>
  );
}