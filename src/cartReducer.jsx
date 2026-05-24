export default function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM':
            return {
                ...state,
                cart: [
                    ...state.cart,
                    { id: crypto.randomUUID(), name: action.payload.name, price: action.payload.price }
                ]
            }
        case 'REMOVE_ITEM':
            return {
                ...state,
                cart:
                    state.cart.filter((item) => {
                        return item.id !== action.payload.id
                    })

            }
        default:
            return state
    }
}