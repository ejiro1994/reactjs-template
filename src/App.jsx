import ProductList from './ProductList'
import Cart from './Cart'
import CartProvider from './CartProvider'
function App() {
  return <CartProvider><ProductList /><Cart /></CartProvider>
}

export default App;
