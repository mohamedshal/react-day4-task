import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CartProvider } from "@/context/CartContext"
import { MainLayout } from "@/components/MainLayout"
import { ProductsList } from "@/components/ProductsList"
import { ProductDetails } from "@/components/ProductDetails"
import { Cart } from "@/components/Cart"
import { Register } from "@/components/Register"
import { NotFound } from "@/components/NotFound"

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<ProductsList />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="cart" element={<Cart />} />
            <Route path="register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
