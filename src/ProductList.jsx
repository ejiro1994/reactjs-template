import { useContext } from 'react'
import CartContext from './CartContext'
const products = [
    { id: 1, name: 'apple', price: 3 },
    { id: 2, name: 'banana', price: 5 },
    { id: 3, name: 'pear', price: 10 },
]

export default function ProductList() {
    const { state, dispatch } = useContext(CartContext)
    return (
        <div><ul>
            {products.map((product) => {
                const { id, name, price } = product
                return <li key={id}>{name} <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: {id: crypto.randomUUID(), name, price} })}>Add</button></li>
            })}
        </ul></div>
    );
}