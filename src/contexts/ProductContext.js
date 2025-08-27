"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { getAllProducts, getProductById, getCategories } from "../services/api"

const ProductContext = createContext()

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider")
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getAllProducts()
      setProducts(data)
    } catch (err) {
      setError("Failed to fetch products")
      console.error("Error fetching products:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (err) {
      console.error("Error fetching categories:", err)
    }
  }

  const getProduct = async (id) => {
    try {
      setLoading(true)
      setError(null)
      const product = await getProductById(id)
      return product
    } catch (err) {
      setError("Failed to fetch product")
      console.error("Error fetching product:", err)
      return null
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const value = {
    products,
    categories,
    loading,
    error,
    fetchProducts,
    getProduct,
    refetch: fetchProducts,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}
