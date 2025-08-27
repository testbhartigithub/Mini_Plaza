"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useProducts } from "../../contexts/ProductContext"
import { useCart } from "../../contexts/CartContext"
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner"
import "./ProductDetail.css"

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProduct } = useProducts()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addingToCart, setAddingToCart] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProduct(id)
        setProduct(productData)
      } catch (error) {
        console.error("Error fetching product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id, getProduct])

  const handleAddToCart = async () => {
    setAddingToCart(true)
    await addToCart(product, quantity)
    setAddingToCart(false)
  }

  if (loading) return <LoadingSpinner />
  if (!product) return <div className="error-message">Product not found</div>

  return (
    <div className="product-detail">
      <button onClick={() => navigate("/")} className="back-btn">
        ← Back to Products
      </button>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img src={product.image || "/placeholder.svg"} alt={product.title} className="product-detail-image" />
        </div>

        <div className="product-info-section">
          <h1 className="product-detail-title">{product.title}</h1>

          <div className="product-rating">
            <span className="stars">{"★".repeat(Math.floor(product.rating.rate))}</span>
            <span className="rating-text">({product.rating.count} reviews)</span>
          </div>

          <div className="product-price">${product.price}</div>

          <div className="product-category">
            Category: <span>{product.category}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="add-to-cart-section">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                className="quantity-select"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <button onClick={handleAddToCart} disabled={addingToCart} className="add-to-cart-btn">
              {addingToCart ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
