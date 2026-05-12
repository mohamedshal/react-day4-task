import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { fetchProduct, type DummyProduct } from "@/lib/api"
import { useCart } from "@/context/CartContext"

export function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState<DummyProduct | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError("")
    setQuantity(1)
    setSelectedImage(0)
    fetchProduct(Number(id))
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-destructive">{error || "Product not found"}</p>
        <Button className="mt-4" onClick={() => navigate("/")}>
          Back to Products
        </Button>
      </div>
    )
  }

  const inStock = product.stock > 0

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Button variant="ghost" onClick={() => navigate("/")} className="mb-4">
        &larr; Back to Products
      </Button>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-lg border bg-muted">
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border-2 ${
                    i === selectedImage ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.category}
          </p>
          <h1 className="mt-1 text-3xl font-bold">{product.title}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <div>
              <span className="font-semibold">Category:</span> {product.category}
            </div>
            {product.brand && (
              <div>
                <span className="font-semibold">Brand:</span> {product.brand}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="inline-flex items-center rounded-md bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100">
                -{product.discountPercentage.toFixed(0)}%
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex items-center gap-1 text-sm">
              <svg className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {product.rating.toFixed(1)} / 5
            </span>
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${
                inStock
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100"
              }`}
            >
              {inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {inStock && (
            <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">
              Only {product.stock} Items Left! Don't miss it.
            </p>
          )}

          {inStock && (
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center rounded-md border">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 items-center justify-center text-lg hover:bg-muted"
                >
                  -
                </button>
                <span className="flex h-9 w-12 items-center justify-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="flex h-9 w-9 items-center justify-center text-lg hover:bg-muted"
                >
                  +
                </button>
              </div>
              <Button
                onClick={() =>
                  addItem({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail,
                  })
                }
              >
                Add to Cart
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
