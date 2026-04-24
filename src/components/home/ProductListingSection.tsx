import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterPanel, type FilterState } from "./FilterPanel";
import { ProductCard } from "../products/ProductCard";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/store";

type ProductListingSectionProps = {
  products: Product[];
  selectedCategory?: string;
};

const PAGE_SIZE = 8;

export function ProductListingSection({
  products,
  selectedCategory,
}: ProductListingSectionProps) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("q") || "";
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sortBy, setSortBy] = useState("featured");

  const [filters, setFilters] = useState<FilterState>({
    categories: selectedCategory ? [selectedCategory] : [],
    roastLevel: [],
    origins: [],
    maxPrice: 100,
  });

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products]
  );

  const roastLevels = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => product.roastLevel).filter(Boolean))
      ) as string[],
    [products]
  );

  const origins = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => product.origin).filter(Boolean))
      ) as string[],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Фильтр по выбранной категории
    if (selectedCategory && !filters.categories.includes(selectedCategory)) {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Фильтр по категориям
    if (filters.categories.length > 0) {
      result = result.filter((product) =>
        filters.categories.includes(product.category)
      );
    }

    // Фильтр по степени обжарки
    if (filters.roastLevel.length > 0) {
      result = result.filter(
        (product) =>
          product.roastLevel &&
          filters.roastLevel.includes(product.roastLevel)
      );
    }

    // Фильтр по происхождению
    if (filters.origins.length > 0) {
      result = result.filter(
        (product) => product.origin && filters.origins.includes(product.origin)
      );
    }

    // Фильтр по максимальной цене
    result = result.filter((product) => product.price <= filters.maxPrice);

    // Поиск по тексту
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(searchLower) ||
          product.description.toLowerCase().includes(searchLower) ||
          product.category.toLowerCase().includes(searchLower)
      );
    }

    // Сортировка
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "best-sellers") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }

    return result;
  }, [products, filters, selectedCategory, search, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredProducts.length));
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setVisibleCount(PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setFilters({
      categories: selectedCategory ? [selectedCategory] : [],
      roastLevel: [],
      origins: [],
      maxPrice: 100,
    });
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="container px-4 py-12 md:px-8 md:py-16">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Боковая панель фильтров */}
        <aside className="lg:w-80">
          <FilterPanel
            filters={filters}
            categories={categories}
            roastLevels={roastLevels}
            origins={origins}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            mobileOpen={mobileFiltersOpen}
            onMobileToggle={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          />
        </aside>

        {/* Основной контент */}
        <div className="flex-1 space-y-6">
          {/* Верхняя панель с сортировкой и количеством */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Показано {displayedProducts.length} из {filteredProducts.length} товаров
            </p>
            <div className="flex items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Сортировка" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Рекомендуемые</SelectItem>
                  <SelectItem value="newest">Сначала новинки</SelectItem>
                  <SelectItem value="price-low">Сначала дешевле</SelectItem>
                  <SelectItem value="price-high">Сначала дороже</SelectItem>
                  <SelectItem value="best-sellers">Хиты продаж</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Сетка товаров */}
          {displayedProducts.length === 0 ? (
            <div className="flex h-96 flex-col items-center justify-center text-center">
              <p className="text-lg text-muted-foreground">Товары не найдены</p>
              <p className="text-sm text-muted-foreground">
                Попробуйте изменить параметры фильтрации
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Кнопка "Загрузить еще" */}
          {hasMore && (
            <div className="flex justify-center pt-8">
              <Button onClick={loadMore} variant="outline" size="lg">
                Загрузить еще
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}