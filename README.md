# DMD Clothing - E-Commerce Website

A modern, full-featured e-commerce website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog**: Browse shirts, court wear, jeans, watches, jackets, and shoes
- 🔐 **Authentication**: User signup and login functionality
- ⭐ **Reviews & Ratings**: Real customer reviews and ratings for each product
- 🛒 **Shopping Cart**: Add items to cart with size and color selection
- 🔍 **Search & Filter**: Search products and filter by category
- 📱 **Responsive Design**: Beautiful, modern UI that works on all devices
- 💳 **Checkout**: Order summary with tax and shipping calculations
- 👤 **User Dashboard**: Personal account dashboard

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── cart/              # Shopping cart page
│   ├── dashboard/         # User dashboard
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── products/          # Products listing and detail pages
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Footer.tsx         # Footer component
│   └── ProductCard.tsx    # Product card component
├── data/                  # Data files
│   └── products.ts        # Product data with reviews
├── store/                 # State management
│   ├── cartStore.ts       # Shopping cart state
│   └── authStore.ts       # Authentication state
└── public/                # Static assets
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **React Icons**: Icon library

## Features in Detail

### Products
- 12+ products across 6 categories
- Product images, descriptions, and pricing
- Size and color options
- Stock status

### Reviews & Ratings
- Customer reviews with ratings (1-5 stars)
- Realistic review data
- Review dates and user names
- Average rating display

### Shopping Cart
- Add/remove items
- Quantity management
- Size and color selection
- Persistent cart (saved in localStorage)
- Order summary with calculations

### Authentication
- User registration
- User login
- Protected routes
- Session persistence

## Future Enhancements

- Payment integration
- Order history
- Wishlist functionality
- Product recommendations
- Admin dashboard
- Email notifications
- Product image gallery
- Advanced filtering options

## License

This project is open source and available for personal and commercial use.

