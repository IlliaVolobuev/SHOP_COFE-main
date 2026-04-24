import { Link, useParams } from "react-router-dom";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { products } from "@/data/products";

export function ProductPage() {
  const { productId } = useParams();

  if (productId) {
    const product = products.find((item) => item.id === productId);

    if (!product) {
      return (
        <div className="section-shell bg-background">
          <div className="container space-y-4">
            <h1 className="font-serif text-h3">Product not found</h1>
            <p className="text-body text-gray-700">
              The requested product does not exist in the current demo catalog.
            </p>
            <Link to="/products" className="text-sm font-medium text-primary">
              Back to catalog
            </Link>
          </div>
        </div>
      );
    }

    return <ProductDetailView product={product} />;
  }

  return (
    <section className="section-shell bg-background">
      <div className="container space-y-8">
        <div className="space-y-3">
          <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
            Catalog
          </p>
          <h1 className="font-serif text-h2 text-foreground">
            Fresh coffee and brewing essentials
          </h1>
          <p className="max-w-2xl text-body text-gray-700">
            A lightweight fallback catalog is now wired into the app so routing
            and product pages work consistently.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
