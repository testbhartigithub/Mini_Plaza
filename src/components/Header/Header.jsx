import { Link } from "react-router-dom"
import { useCart } from "../../contexts/CartContext"
import "./Header.css"

const Header = () => {
  const { cart } = useCart()

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <h1>Mini Plaza</h1>
        </Link>

        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Products
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
