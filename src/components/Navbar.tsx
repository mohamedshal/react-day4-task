import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"

export function Navbar() {
  const { itemCount } = useCart()

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          ShopApp
        </Link>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">Products</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/cart" className="relative">
              Cart
              {itemCount > 0 && (
                <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/register">Register</Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}
