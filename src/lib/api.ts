const BASE_URL = "https://dummyjson.com"

export interface DummyProduct {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}

export interface PaginatedResponse {
  products: DummyProduct[]
  total: number
  skip: number
  limit: number
}

export async function fetchProducts(limit = 10, skip = 0): Promise<PaginatedResponse> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`)
  if (!res.ok) throw new Error("Failed to fetch products")
  return res.json()
}

export async function fetchProduct(id: number): Promise<DummyProduct> {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  if (!res.ok) throw new Error("Failed to fetch product")
  return res.json()
}
