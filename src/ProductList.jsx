import useCart from './useCart'
const products = [
    { id: 1, name: 'rolex', price: 100 },
    { id: 2, name: 'chain', price: 200 },
    { id: 3, name: 'bracelet', price: 300 },
]

export default function ProductList() {
    const { dispatch } = useCart()

    return <div>
        {products.map((item) => {
            const { name, price, id } = item
            return <div key={id}>{name} {price} <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: item })}>add item</button></div>
        })}
    </div>
}