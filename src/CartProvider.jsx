import { useReducer, useEffect } from 'react'
import CartContext from './CartContext'
import cartReducer from './cartReducer'


const savedCart = JSON.parse(localStorage.getItem('cart') || '{ "cart": [] }')



export default function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, savedCart)

    useEffect(()=> {
        localStorage.setItem('cart', JSON.stringify(state))
    },[state])

    return <CartContext.Provider value={{ state, dispatch }} >
        {children}
    </CartContext.Provider>

}