import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@animaapp/playground-react-sdk";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsTrigger, TabsList } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, getImageAlt, renderStars } from "@/lib/utils";
import type { Product, Review } from "@/types/store";

type ProductDetailViewProps = {
  product: Product;
};

const grindOptions = ["Whole Bean", "Espresso", "Filter"];
const sizeOptions = ["250g", "500g", "1kg"];

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(product.imageUrl);
  const [selectedGrind, setSelectedGrind] = useState("Whole Bean");
  const [selectedSize, setSelectedSize] = useState("250g");
  const [quantity, setQuantity] = useState(1);

  const { data: reviews } = useQuery("Review", {
    where: { productId: product.id },
    orderBy: { createdAt: "desc" },
  });

  const { data: recommended } = useQuery("Product", {
    where: {
      category: product.category,
      id: { ne: product.id },
    },
    limit: 4,
  });

  const { create, isPending } = useMutation("CartItem");

  const gallery = useMemo(
    () => [product.imageUrl, product.imageUrl, product.imageUrl],
    [product.imageUrl]
  );

  const handleAddToCart = async () => {
    await create({
      productId: product.id,
      quantity,
      grindType: product.category === "Accessories" ? undefined : selectedGrind,
      size: product.category === "Accessories" ? undefined : selectedSize,
    });
  };

  return (
    <div className="section-shell bg-background">
      <div className="container space-y-12">
        {/* Хлебные крошки */}
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/"
            className="text-secondary transition duration-300 ease-in hover:text-foreground"
          >
            Shop
          </Link>
          <span className="text-gray-500">/</span>
          <span className="text-foreground">{product.category}</span>
          <span className="text-gray-500">/</span>
          <span className="text-muted-foreground">{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Галерея изображений */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <img
                src={selectedImage}
                alt={getImageAlt(selectedImage, product.name)}
                className="h-[520px] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`cursor-pointer overflow-hidden rounded-lg border border-border bg-card transition duration-300 ease-in hover:brightness-105 ${
                    selectedImage === image ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <img
                    src={image}
                    alt={getImageAlt(image)}
                    className="h-24 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Информация о продукте */}
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-4xl font-bold text-card-foreground">
                {product.name}
              </h1>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {renderStars(product.rating || 0)}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({reviews?.length || 0} отзывов)
                </span>
              </div>
            </div>

            <div className="text-3xl font-bold text-primary">
              {formatCurrency(product.price)}
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            {/* Опции помола */}
            {product.category !== "Accessories" && (
              <div className="space-y-3">
                <label className="text-sm font-medium">Помол</label>
                <div className="flex flex-wrap gap-2">
                  {grindOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedGrind(option)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        selectedGrind === option
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Опции размера */}
            {product.category !== "Accessories" && (
              <div className="space-y-3">
                <label className="text-sm font-medium">Вес</label>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedSize(option)}
                      className={`rounded-full border px-4 py-2 text-sm transition ${
                        selectedSize === option
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Количество и кнопка добавления */}
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-lg border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-muted"
                >
                  -
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-muted"
                >
                  +
                </button>
              </div>
              <Button onClick={handleAddToCart} disabled={isPending} size="lg">
                {isPending ? "Добавление..." : "Добавить в корзину"}
              </Button>
            </div>

            {/* Детали продукта в аккордеоне */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="details">
                <AccordionTrigger>Детали продукта</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• Страна происхождения: {product.origin || "Не указана"}</p>
                    <p>• Степень обжарки: {product.roastLevel || "Средняя"}</p>
                    <p>• Рекомендация по завариванию: {product.brewingGuide || "Стандартная"}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Рекомендуемые товары */}
        {recommended && recommended.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif">Вам также может понравиться</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Здесь должен быть компонент ProductCard для каждого товара */}
              {recommended.map((recProduct) => (
                <div key={recProduct.id}>
                  {/* <ProductCard product={recProduct} /> */}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
