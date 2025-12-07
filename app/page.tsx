import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'

export default function Home() {
  const featuredProducts = products.slice(0, 6)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Welcome to DMD Clothing
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover premium fashion for every occasion
        </p>
        <Link
          href="/products"
          className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            View All Products →
          </Link>
        </div>
      </section>
    </div>
  )
}


