import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Trash, Plus, Minus } from "@phosphor-icons/react";
import { useMutation, useQuery } from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatCurrency } from "@/lib/utils";
import type { CartItem, Product } from "@/types/store";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { data, isPending, error, refetch } = useQuery("Cart", {
    include: ["product"],
  });

  const { create: updateCart, isPending: isUpdating } = useMutation("Cart");
  const { create: removeFromCart, isPending: isRemoving } = useMutation("CartRemove");

  const cartItems = data?.cartItems || [];
  const cartId = data?.id;

  const total = useMemo(() => {
    return cartItems.reduce((sum: number, item: CartItem) => {
      const price = item.product?.price || 0;
      return sum + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      await removeFromCart({ id: itemId });
    } else {
      await updateCart({ id: itemId, quantity: newQuantity });
    }
    refetch();
  };

  const removeItem = async (itemId: string) => {
    await removeFromCart({ id: itemId });
    refetch();
  };

  const handleCheckout = () => {
    // Логика оформления заказа
    console.log("Checkout clicked");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Оверлей */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50"
            onClick={onClose}
          />

          {/* Дровер корзины */}
          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-background"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ ease: "easeInOut", duration: 0.3 }}
            aria-label="Shopping cart"
          >
            {/* Заголовок */}
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="font-serif text-h5 text-card-foreground">
                  Your cart
                </h2>
                <p className="text-small text-gray-500">
                  Warm brews, ready to ship.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="hover:bg-muted"
              >
                <X size={20} />
              </Button>
            </div>

            {/* Содержимое корзины */}
            {isPending ? (
              <div className="flex flex-1 items-center justify-center">
                <p>Loading...</p>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4">
                <p className="text-muted-foreground">Your cart is empty</p>
                <Button onClick={onClose} variant="outline">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <ScrollArea className="flex-1 px-6">
                  <div className="space-y-4 py-4">
                    {cartItems.map((item: CartItem) => (
                      <div key={item.id} className="flex gap-4">
                        {/* Изображение товара */}
                        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                          <img
                            src={item.product?.imageUrl || "/placeholder.png"}
                            alt={item.product?.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Информация о товаре */}
                        <div className="flex flex-1 flex-col gap-1">
                          <div className="flex justify-between">
                            <h3 className="font-medium text-card-foreground">
                              {item.product?.name}
                            </h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => removeItem(item.id)}
                              disabled={isRemoving}
                            >
                              <Trash size={14} />
                            </Button>
                          </div>
                          <p className="text-small text-muted-foreground">
                            {item.grindType && `Помол: ${item.grindType}`}
                            {item.size && ` • ${item.size}`}
                          </p>
                          <p className="font-medium text-primary">
                            {formatCurrency(item.product?.price || 0)}
                          </p>

                          {/* Контролы количества */}
                          <div className="flex items-center gap-2 pt-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              disabled={isUpdating}
                            >
                              <Minus size={12} />
                            </Button>
                            <span className="w-8 text-center text-sm">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              disabled={isUpdating}
                            >
                              <Plus size={12} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Нижняя панель с итогом */}
                <div className="border-t border-border p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>{formatCurrency(total)}</span>
                    </div>
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleCheckout}
                    >
                      Checkout
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={onClose}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}