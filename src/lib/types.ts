export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
  categoryId: string;
  stock: number;
};

export type Category = {
  id:string;
  name: string;
  slug: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
};

export type PromoCode = {
  id: string;
  code: string;
  type: 'percentage' | 'flat';
  value: number;
  minOrder: number;
  usageLimit: number;
  used: number;
  expiryDate: string; // ISO 8601 format
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  joinedDate: string; // ISO 8601 format
};
