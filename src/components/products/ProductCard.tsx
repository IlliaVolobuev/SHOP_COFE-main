import { Link } from "react-router-dom";
import { useMutation } from "@animaapp/playground-react-sdk";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { type Product } from "@/types/store";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { create, isPending } = useMutation("CartItem");

  const handleAddToCart = async () => {
    try {
      await create({
        productId: product.id,
        quantity: 1,
        grindType: product.category === "Accessories" ? undefined : "Whole Bean"
      });
    } catch (error) {
      console.error("Ошибка при добавлении в корзину:", error);
    }
  };

  return (
    <Card className="group h-full overflow-hidden border-border bg-card transition duration-300 ease-in hover:scale-[1.02] hover:brightness-105">
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <img
          src={product.imageUrl}
          alt={
            product.category === "Coffee"
              ? "whole coffee beans"
              : product.category === "Ground"
              ? "ground coffee preparation"
              : "coffee accessories set"
          }
          loading="lazy"
          className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <CardContent className="space-y-4 p-6">
        <p className="text-small uppercase tracking-[0.18em] text-secondary">
          {product.category}
        </p>
        
        <Link to={`/products/${product.id}`} className="block">
          <h3 className="font-serif text-h5 text-card-foreground hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="line-clamp-2 text-body text-gray-700">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <span className="text-xl font-bold text-primary">
          {product.price} ₽
        </span>
        <Button 
          onClick={handleAddToCart} 
          disabled={isPending}
          className="flex items-center gap-2"
        >
          {isPending ? "Добавление..." : "В корзину"}
        </Button>
      </CardFooter>
    </Card>
  );
}
