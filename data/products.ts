export interface Review {
  id: string
  userName: string
  rating: number
  comment: string
  date: string
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  description: string
  inStock: boolean
  rating: number
  reviewCount: number
  reviews: Review[]
  sizes?: string[]
  colors?: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic White Shirt',
    category: 'shirt',
    price: 49.99,
    originalPrice: 69.99,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop&auto=format',
    description: 'Premium cotton white shirt perfect for any occasion. Comfortable fit and easy to care for.',
    inStock: true,
    rating: 4.5,
    reviewCount: 128,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black'],
    reviews: [
      {
        id: 'r1',
        userName: 'John Smith',
        rating: 5,
        comment: 'Excellent quality! Fits perfectly and looks great. Highly recommend!',
        date: '2024-01-15'
      },
      {
        id: 'r2',
        userName: 'Sarah Johnson',
        rating: 4,
        comment: 'Good shirt, comfortable fabric. Slightly expensive but worth it.',
        date: '2024-01-10'
      },
      {
        id: 'r3',
        userName: 'Mike Davis',
        rating: 5,
        comment: 'Perfect for office wear. Great quality and durable.',
        date: '2024-01-08'
      }
    ]
  },
  {
    id: '2',
    name: 'Slim Fit Court Shirt',
    category: 'court',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500',
    description: 'Elegant court shirt with slim fit design. Perfect for formal events and business meetings.',
    inStock: true,
    rating: 4.7,
    reviewCount: 95,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Gray', 'White'],
    reviews: [
      {
        id: 'r4',
        userName: 'David Wilson',
        rating: 5,
        comment: 'Amazing fit! Looks very professional. Great for court appearances.',
        date: '2024-01-20'
      },
      {
        id: 'r5',
        userName: 'Emily Brown',
        rating: 4,
        comment: 'Nice quality, good material. Would buy again.',
        date: '2024-01-12'
      }
    ]
  },
  {
    id: '3',
    name: 'Classic Blue Jeans',
    category: 'jeans',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    description: 'Classic fit blue jeans made from premium denim. Comfortable and stylish for everyday wear.',
    inStock: true,
    rating: 4.6,
    reviewCount: 203,
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Blue', 'Black', 'Light Blue'],
    reviews: [
      {
        id: 'r6',
        userName: 'James Anderson',
        rating: 5,
        comment: 'Best jeans I\'ve ever owned! Perfect fit and great quality denim.',
        date: '2024-01-18'
      },
      {
        id: 'r7',
        userName: 'Lisa Martinez',
        rating: 4,
        comment: 'Comfortable and durable. True to size. Love them!',
        date: '2024-01-14'
      },
      {
        id: 'r8',
        userName: 'Robert Taylor',
        rating: 5,
        comment: 'Excellent quality jeans. Worth every penny.',
        date: '2024-01-11'
      }
    ]
  },
  {
    id: '4',
    name: 'Leather Watch - Classic',
    category: 'watch',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    description: 'Elegant leather strap watch with stainless steel case. Water resistant and timeless design.',
    inStock: true,
    rating: 4.8,
    reviewCount: 167,
    sizes: ['One Size'],
    colors: ['Brown Leather', 'Black Leather', 'Silver'],
    reviews: [
      {
        id: 'r9',
        userName: 'Michael Chen',
        rating: 5,
        comment: 'Beautiful watch! Great craftsmanship and looks expensive.',
        date: '2024-01-19'
      },
      {
        id: 'r10',
        userName: 'Jennifer Lee',
        rating: 5,
        comment: 'Perfect gift! My husband loves it. High quality.',
        date: '2024-01-16'
      },
      {
        id: 'r11',
        userName: 'Chris Thompson',
        rating: 4,
        comment: 'Nice watch, accurate timekeeping. Leather strap is comfortable.',
        date: '2024-01-13'
      }
    ]
  },
  {
    id: '5',
    name: 'Winter Jacket - Premium',
    category: 'jacket',
    price: 129.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    description: 'Warm and stylish winter jacket with premium insulation. Perfect for cold weather.',
    inStock: true,
    rating: 4.7,
    reviewCount: 142,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Gray'],
    reviews: [
      {
        id: 'r12',
        userName: 'Amanda White',
        rating: 5,
        comment: 'Very warm and stylish! Perfect for winter. Great quality.',
        date: '2024-01-17'
      },
      {
        id: 'r13',
        userName: 'Daniel Garcia',
        rating: 4,
        comment: 'Good jacket, keeps me warm. Fits well.',
        date: '2024-01-15'
      },
      {
        id: 'r14',
        userName: 'Jessica Adams',
        rating: 5,
        comment: 'Love this jacket! Great value for money.',
        date: '2024-01-12'
      }
    ]
  },
  {
    id: '6',
    name: 'Running Shoes - Pro',
    category: 'shoes',
    price: 99.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Professional running shoes with advanced cushioning technology. Perfect for athletes.',
    inStock: true,
    rating: 4.9,
    reviewCount: 289,
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black/White', 'Blue/White', 'Red/Black'],
    reviews: [
      {
        id: 'r15',
        userName: 'Tom Wilson',
        rating: 5,
        comment: 'Best running shoes ever! Super comfortable and great support.',
        date: '2024-01-21'
      },
      {
        id: 'r16',
        userName: 'Rachel Green',
        rating: 5,
        comment: 'Amazing shoes! Perfect for my daily runs. Highly recommend!',
        date: '2024-01-19'
      },
      {
        id: 'r17',
        userName: 'Kevin Brown',
        rating: 4,
        comment: 'Great shoes, good cushioning. Worth the price.',
        date: '2024-01-16'
      },
      {
        id: 'r18',
        userName: 'Nicole King',
        rating: 5,
        comment: 'Love these shoes! Very comfortable and stylish.',
        date: '2024-01-14'
      }
    ]
  },
  {
    id: '7',
    name: 'Casual Denim Shirt',
    category: 'shirt',
    price: 54.99,
    originalPrice: 74.99,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500',
    description: 'Casual denim shirt with modern fit. Versatile and comfortable for everyday wear.',
    inStock: true,
    rating: 4.4,
    reviewCount: 87,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Light Blue', 'Dark Blue'],
    reviews: [
      {
        id: 'r19',
        userName: 'Alex Turner',
        rating: 4,
        comment: 'Nice casual shirt. Good quality denim.',
        date: '2024-01-18'
      },
      {
        id: 'r20',
        userName: 'Sophie Miller',
        rating: 5,
        comment: 'Perfect fit and great style!',
        date: '2024-01-15'
      }
    ]
  },
  {
    id: '8',
    name: 'Formal Court Blazer',
    category: 'court',
    price: 199.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500',
    description: 'Professional court blazer with premium fabric. Perfect for formal occasions.',
    inStock: true,
    rating: 4.6,
    reviewCount: 76,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Charcoal'],
    reviews: [
      {
        id: 'r21',
        userName: 'Mark Johnson',
        rating: 5,
        comment: 'Excellent blazer! Perfect for court and business meetings.',
        date: '2024-01-20'
      },
      {
        id: 'r22',
        userName: 'Laura Davis',
        rating: 4,
        comment: 'Great quality, fits well. Professional look.',
        date: '2024-01-17'
      }
    ]
  },
  {
    id: '9',
    name: 'Slim Fit Black Jeans',
    category: 'jeans',
    price: 84.99,
    originalPrice: 109.99,
    image: 'https://images.unsplash.com/photo-1582418702059-97ebafb88868?w=500',
    description: 'Slim fit black jeans with stretch fabric. Modern and comfortable.',
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Black'],
    reviews: [
      {
        id: 'r23',
        userName: 'Ryan Moore',
        rating: 5,
        comment: 'Perfect fit! Great quality and very comfortable.',
        date: '2024-01-19'
      },
      {
        id: 'r24',
        userName: 'Emma Wilson',
        rating: 4,
        comment: 'Nice jeans, good stretch. True to size.',
        date: '2024-01-16'
      }
    ]
  },
  {
    id: '10',
    name: 'Smart Watch - Digital',
    category: 'watch',
    price: 179.99,
    originalPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500',
    description: 'Modern smartwatch with fitness tracking and notifications. Stylish and functional.',
    inStock: true,
    rating: 4.7,
    reviewCount: 234,
    sizes: ['One Size'],
    colors: ['Black', 'Silver', 'Rose Gold'],
    reviews: [
      {
        id: 'r25',
        userName: 'Brian Clark',
        rating: 5,
        comment: 'Amazing smartwatch! Great features and battery life.',
        date: '2024-01-21'
      },
      {
        id: 'r26',
        userName: 'Michelle Rodriguez',
        rating: 4,
        comment: 'Love the fitness tracking features. Good value.',
        date: '2024-01-18'
      },
      {
        id: 'r27',
        userName: 'Steven Harris',
        rating: 5,
        comment: 'Best smartwatch I\'ve owned! Highly recommend.',
        date: '2024-01-15'
      }
    ]
  },
  {
    id: '11',
    name: 'Bomber Jacket',
    category: 'jacket',
    price: 119.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500',
    description: 'Stylish bomber jacket with modern design. Perfect for casual and semi-formal occasions.',
    inStock: true,
    rating: 4.6,
    reviewCount: 98,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Olive', 'Navy'],
    reviews: [
      {
        id: 'r28',
        userName: 'Jason Kim',
        rating: 5,
        comment: 'Great jacket! Very stylish and comfortable.',
        date: '2024-01-20'
      },
      {
        id: 'r29',
        userName: 'Melissa Park',
        rating: 4,
        comment: 'Nice quality, good fit. Love the style.',
        date: '2024-01-17'
      }
    ]
  },
  {
    id: '12',
    name: 'Casual Sneakers',
    category: 'shoes',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500',
    description: 'Comfortable casual sneakers perfect for everyday wear. Stylish and durable.',
    inStock: true,
    rating: 4.5,
    reviewCount: 201,
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Gray'],
    reviews: [
      {
        id: 'r30',
        userName: 'Paul Martinez',
        rating: 5,
        comment: 'Very comfortable sneakers! Great for daily use.',
        date: '2024-01-19'
      },
      {
        id: 'r31',
        userName: 'Karen Smith',
        rating: 4,
        comment: 'Good quality shoes. Comfortable and stylish.',
        date: '2024-01-16'
      },
      {
        id: 'r32',
        userName: 'Gregory Lee',
        rating: 5,
        comment: 'Perfect sneakers! Great value for money.',
        date: '2024-01-13'
      }
    ]
  }
]

