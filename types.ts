export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string | string[];
  slug?: string;
  category?: string;
  stock?: number;
}