import {useReducer} from 'react'
import CartContext from './CartContext'
import cartReducer from './cartReducer'
const initialState = {
    cart: []
}

export default function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState)

    return <CartContext.Provider value={{ state, dispatch }} >
        {children}
    </CartContext.Provider>

}