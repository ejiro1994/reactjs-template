import { useContext } from 'react'
import CartContext from './CartContext'
export default function useCart() {
    const context = useContext(CartContext)
    console.log(context)

    if (context === null) {
        throw new Error('must call CartContext inside the CartProvider')
    }


    return context
}