import { Category, Product } from "../pages/types";


export const categories: Category[] = [
  {
    id: 1,
    name: 'Electronics',
    description: 'Latest gadgets and devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
    productCount: 8
  },
  {
    id: 2,
    name: 'Clothing',
    description: 'Fashion for everyone',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop',
    productCount: 6
  },
  {
    id: 3,
    name: 'Home & Garden',
    description: 'Everything for your home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
    productCount: 5
  },
  {
    id: 4,
    name: 'Sports',
    description: 'Equipment and apparel',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    productCount: 4
  }
];

export const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999,
    description: 'Latest Apple smartphone with advanced camera',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    rating: 4.8
  },
  {
    id: 2,
    name: 'MacBook Air',
    price: 1299,
    description: 'Lightweight and powerful laptop',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 3,
    name: 'Wireless Headphones',
    price: 199,
    description: 'Noise cancelling wireless headphones',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 4,
    name: 'Smart Watch',
    price: 299,
    description: 'Fitness tracking and notifications',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 5,
    name: 'Cotton T-Shirt',
    price: 29,
    description: 'Comfortable everyday t-shirt',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 6,
    name: 'Denim Jeans',
    price: 79,
    description: 'Classic blue jeans',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    rating: 4.5
  }
];