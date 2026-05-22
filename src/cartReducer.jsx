export default function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM':
            return {
                ...state,
                cart: [...state.cart, action.payload]
            }

        case 'REMOVE_ITEM':
            return {
                ...state,
                cart: [
                    ...state.cart.filter((item) => {
                        return item.id !== action.payload.id
                    })

                ]
            }
        default:
            return state
    }
}