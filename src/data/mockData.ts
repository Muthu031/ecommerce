import { Category, Product } from "../pages/types";

export const categories: Category[] = [
  {
    id: 1,
    name: 'Electronics',
    description: 'Latest gadgets and devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
    productCount: 12
  },
  {
    id: 2,
    name: 'Clothing',
    description: 'Fashion for everyone',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop',
    productCount: 10
  },
  {
    id: 3,
    name: 'Home & Garden',
    description: 'Everything for your home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
    productCount: 8
  },
  {
    id: 4,
    name: 'Sports',
    description: 'Equipment and apparel',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    productCount: 6
  },
  {
    id: 5,
    name: 'Books',
    description: 'Best sellers and new releases',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop',
    productCount: 7
  },
  {
    id: 6,
    name: 'Beauty',
    description: 'Skincare and cosmetics',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=200&fit=crop',
    productCount: 5
  }
];

export const products: Product[] = [
  // Electronics - 12 products
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999,
    description: 'Latest Apple smartphone with advanced camera system',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    rating: 4.8
  },
  {
    id: 2,
    name: 'MacBook Air',
    price: 1299,
    description: 'Lightweight and powerful laptop for professionals',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 3,
    name: 'Wireless Headphones',
    price: 199,
    description: 'Noise cancelling wireless headphones with premium sound',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 4,
    name: 'Smart Watch',
    price: 299,
    description: 'Fitness tracking and smart notifications',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 5,
    name: 'Gaming Console',
    price: 499,
    description: 'Next-gen gaming console with 4K support',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 6,
    name: 'Digital Camera',
    price: 899,
    description: 'Professional DSLR camera with multiple lenses',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 7,
    name: 'Tablet',
    price: 449,
    description: '10-inch tablet perfect for work and entertainment',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 8,
    name: 'Bluetooth Speaker',
    price: 129,
    description: 'Portable speaker with crystal clear sound',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
    rating: 4.2
  },
  {
    id: 9,
    name: 'Smartphone Case',
    price: 25,
    description: 'Protective case with stylish design',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=300&fit=crop',
    rating: 4.1
  },
  {
    id: 10,
    name: 'Wireless Earbuds',
    price: 159,
    description: 'True wireless earbuds with charging case',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 11,
    name: 'Laptop Stand',
    price: 45,
    description: 'Adjustable laptop stand for ergonomic setup',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop',
    rating: 4.0
  },
  {
    id: 12,
    name: 'External Hard Drive',
    price: 89,
    description: '1TB portable hard drive for data storage',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=300&h=300&fit=crop',
    rating: 4.3
  },

  // Clothing - 10 products
  {
    id: 13,
    name: 'Cotton T-Shirt',
    price: 29,
    description: 'Comfortable everyday t-shirt in various colors',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 14,
    name: 'Denim Jeans',
    price: 79,
    description: 'Classic blue jeans with perfect fit',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 15,
    name: 'Winter Jacket',
    price: 149,
    description: 'Warm winter jacket for cold weather',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 16,
    name: 'Running Shoes',
    price: 120,
    description: 'Lightweight running shoes with cushioning',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 17,
    name: 'Formal Shirt',
    price: 65,
    description: 'Elegant formal shirt for business occasions',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop',
    rating: 4.2
  },
  {
    id: 18,
    name: 'Summer Dress',
    price: 55,
    description: 'Light and comfortable summer dress',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 19,
    name: 'Leather Belt',
    price: 35,
    description: 'Genuine leather belt with metal buckle',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=300&h=300&fit=crop',
    rating: 4.1
  },
  {
    id: 20,
    name: 'Wool Sweater',
    price: 85,
    description: 'Warm wool sweater for winter season',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 21,
    name: 'Sports Shorts',
    price: 32,
    description: 'Breathable sports shorts for workouts',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop',
    rating: 4.0
  },
  {
    id: 22,
    name: 'Designer Handbag',
    price: 299,
    description: 'Luxury designer handbag with multiple compartments',
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop',
    rating: 4.8
  },

  // Home & Garden - 8 products
  {
    id: 23,
    name: 'Coffee Table',
    price: 199,
    description: 'Modern wooden coffee table for living room',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 24,
    name: 'Bedding Set',
    price: 89,
    description: 'Luxury cotton bedding set with pillow cases',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 25,
    name: 'Garden Tools',
    price: 45,
    description: 'Complete set of gardening tools',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop',
    rating: 4.2
  },
  {
    id: 26,
    name: 'Kitchen Blender',
    price: 75,
    description: 'High-power blender for smoothies and cooking',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 27,
    name: 'Wall Art',
    price: 120,
    description: 'Modern abstract wall art painting',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 28,
    name: 'Outdoor Grill',
    price: 299,
    description: 'Gas powered outdoor barbecue grill',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 29,
    name: 'Vacuum Cleaner',
    price: 189,
    description: 'Bagless vacuum cleaner with HEPA filter',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 30,
    name: 'Plant Pots Set',
    price: 35,
    description: 'Set of 3 ceramic plant pots for indoor plants',
    category: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop',
    rating: 4.1
  },

  // Sports - 6 products
  {
    id: 31,
    name: 'Basketball',
    price: 49,
    description: 'Official size basketball for professional play',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 32,
    name: 'Yoga Mat',
    price: 35,
    description: 'Non-slip yoga mat for exercise and meditation',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 33,
    name: 'Dumbbell Set',
    price: 89,
    description: 'Adjustable dumbbell set for home workouts',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 34,
    name: 'Tennis Racket',
    price: 129,
    description: 'Professional tennis racket with case',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 35,
    name: 'Cycling Helmet',
    price: 55,
    description: 'Safety certified cycling helmet',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 36,
    name: 'Camping Tent',
    price: 199,
    description: '4-person camping tent with rainfly',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?w=300&h=300&fit=crop',
    rating: 4.4
  },

  // Books - 7 products
  {
    id: 37,
    name: 'Bestseller Novel',
    price: 15,
    description: 'Award-winning fiction novel',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop',
    rating: 4.8
  },
  {
    id: 38,
    name: 'Cookbook',
    price: 25,
    description: 'Collection of international recipes',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 39,
    name: 'Science Fiction',
    price: 18,
    description: 'Epic space adventure novel',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 40,
    name: 'Self-Help Guide',
    price: 22,
    description: 'Personal development and growth guide',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop',
    rating: 4.3
  },
  {
    id: 41,
    name: 'Childrens Book',
    price: 12,
    description: 'Colorful illustrated childrens storybook',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1629992101753-56d196c8aabb?w=300&h=300&fit=crop',
    rating: 4.7
  },
  {
    id: 42,
    name: 'Business Strategy',
    price: 30,
    description: 'Guide to successful business management',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 43,
    name: 'History Book',
    price: 28,
    description: 'Comprehensive world history volume',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    rating: 4.2
  },

  // Beauty - 5 products
  {
    id: 44,
    name: 'Face Cream',
    price: 45,
    description: 'Anti-aging face cream with natural ingredients',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop',
    rating: 4.6
  },
  {
    id: 45,
    name: 'Perfume',
    price: 89,
    description: 'Luxury fragrance with long-lasting scent',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&h=300&fit=crop',
    rating: 4.8
  },
  {
    id: 46,
    name: 'Makeup Kit',
    price: 65,
    description: 'Complete makeup set with brushes',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop',
    rating: 4.4
  },
  {
    id: 47,
    name: 'Hair Dryer',
    price: 75,
    description: 'Professional hair dryer with multiple settings',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop',
    rating: 4.5
  },
  {
    id: 48,
    name: 'Skincare Set',
    price: 120,
    description: 'Complete skincare routine package',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=300&fit=crop',
    rating: 4.7
  }
];