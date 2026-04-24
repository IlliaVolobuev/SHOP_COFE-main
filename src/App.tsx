import { useMemo, useState } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { useQuery, AnimaProvider } from "@animaapp/playground-react-sdk";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { HomePage } from "@/pages/HomePage";
import { ProductPage } from "@/pages/ProductPage";
import { AboutPage } from "@/pages/AboutPage";
import { BlogPage } from "@/pages/BlogPage";
import { ContactPage } from "@/pages/ContactPage";
import type { CartItem } from "@/types/store";

function AppLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const { data: cartItems } = useQuery("CartItem");
  const normalizedCartItems = (cartItems ?? []) as CartItem[];

  const cartCount = useMemo(
    () => normalizedCartItems.reduce((sum, item) => sum + item.quantity, 0),
    [normalizedCartItems],
  );

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/:productId" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AnimaProvider>
      <HashRouter>
        <AppLayout />
      </HashRouter>
    </AnimaProvider>
  );
}
