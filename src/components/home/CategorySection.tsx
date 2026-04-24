import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@/types/store";
import { getCategoryAlt, getCategoryImage } from "@/lib/utils";

type CategorySectionProps = {
  products: Product[];
  onSelectCategory: (category: string) => void;
};

export function CategorySection({ products, onSelectCategory }: CategorySectionProps) {
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.12, ease: "power1.inOut" }
    );
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category)));
    return unique.slice(0, 6).map((category) => ({
      title: category,
      description:
        category === "Whole Bean"
          ? "Freshly roasted beans for dialed-in brewing."
          : category === "Ground"
          ? "Balanced convenience for consistent cups."
          : category === "Accessories"
          ? "Tools that keep the brew precise and calm."
          : category === "Gift Box"
          ? "Curated boxes ready to share."
          : "Thoughtful products for daily coffee rituals.",
      image: getCategoryImage(category),
      alt: getCategoryAlt(category),
    }));
  }, [products]);

  return (
    <div className="container space-y-10 py-12">
      {/* Заголовок секции */}
      <div className="max-w-2xl space-y-4">
        <p className="font-mono text-small uppercase tracking-[0.2em] text-secondary">
          Browse by category
        </p>
        <h2 className="font-serif text-h2 text-foreground">
          Choose the path to your next cup
        </h2>
        <p className="text-body text-gray-700">
          From expressive single origins to everyday brewing tools, every
          category offers something unique for your coffee journey.
        </p>
      </div>

      {/* Сетка категорий */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <button
            key={category.title}
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => onSelectCategory(category.title)}
            className="group text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <Card className="h-full overflow-hidden transition duration-300 ease-in hover:scale-[1.02] hover:shadow-lg">
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <CardContent className="space-y-2 p-6">
                <h3 className="font-serif text-h5 text-card-foreground">
                  {category.title}
                </h3>
                <p className="text-body text-muted-foreground">
                  {category.description}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-primary transition-all group-hover:translate-x-1">
                  Shop Now →
                </span>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}