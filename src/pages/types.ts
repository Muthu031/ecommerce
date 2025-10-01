export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export type AppState = {
  selectedCategory: string | null;
  showCategories: boolean;
  loading: boolean;
};