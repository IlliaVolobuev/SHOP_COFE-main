import { Link } from "react-router-dom";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TrustSection } from "@/components/home/TrustSection";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";

export function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <HeroSection />

      <section className="section-shell bg-background">
        <div className="container space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
                Featured coffees
              </p>
              <h2 className="font-serif text-h2 text-foreground">
                Roasts worth opening the grinder for
              </h2>
              <p className="max-w-2xl text-body text-gray-700">
                A small curated lineup to keep the storefront working while the
                broader catalog is still being assembled.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-primary transition hover:text-secondary"
            >
              View all products
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <TrustSection />
      <NewsletterSection />
    </>
  );
}
