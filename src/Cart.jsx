import {useContext} from 'react'
import CartContext from './CartContext'
export default function Cart(  ) {
    const {state, dispatch} = useContext(CartContext)
  return (
    <div>
        {state.cart.map((item) => {
            const {id, name, price} = item
            return <div key={id}>{`${name} £${price}`}<button onClick={() => dispatch({type: 'REMOVE_ITEM', payload: item})}>Remove</button></div>
        })}
    </div>
  );
}