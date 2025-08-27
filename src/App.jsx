import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ProductProvider } from "./contexts/ProductContext"
import { CartProvider } from "./contexts/CartContext"
import Header from "./components/Header/Header"
import ProductListing from "./components/ProductListing/ProductListing"
import ProductDetail from "./components/ProductDetail/ProductDetail"
import Cart from "./components/Cart/Cart"
import Checkout from "./components/Checkout/Checkout"
import "./App.css"

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <Router>
          <div className="app">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<ProductListing />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </main>
          </div>
        </Router>
      </CartProvider>
    </ProductProvider>
  )
}

export default App
