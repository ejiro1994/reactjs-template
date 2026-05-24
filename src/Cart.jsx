import useCart from './useCart'
export default function Cart(){
    const {state, dispatch} = useCart()
    


    return <div>
        {state.cart.map((item)=> {
            const {name, price, id} = item
            return <div key={id}>{name} {price}<button onClick={()=>dispatch({type: 'REMOVE_ITEM', payload: item})} >Remove Item</button></div>
        })}
        <div>Total: {state.cart.reduce((acc, item)=> acc + item.price, 0)}</div>
    </div>
}