import CartProvider from './CartProvider'
import ProductList from './ProductList'
import Cart from './Cart'
function App() {

  return <CartProvider>
      <ProductList />
      <Cart />
  </CartProvider>
}

export default App;
