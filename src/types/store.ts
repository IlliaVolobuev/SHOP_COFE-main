export type Product = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
  name: string;
  description: string;
  price: number;
  category: string;
  roastLevel?: string;
  origin?: string;
  imageUrl: string;
  stockQuantity: number;
  rating: number;
};

export type CartItem = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
  productId: string;
  quantity: number;
  grindType?: string;
  size?: string;
};

export type Review = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
  productId: string;
  rating: number;
  comment: string;
};

export type Order = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdByUserId: string | null;
  totalAmount: number;
  status: string;
  shippingAddress: string;
};