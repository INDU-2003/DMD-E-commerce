'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi'

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Please Login</h1>
        <p className="text-gray-600 mb-6">You need to be logged in to view your cart.</p>
        <button
          onClick={() => router.push('/login')}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700"
        >
          Go to Login
        </button>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FiShoppingBag size={64} className="mx-auto text-gray-400 mb-4" />
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">Add some items to your cart to continue shopping.</p>
        <button
          onClick={() => router.push('/products')}
          className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700"
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  const handleCheckout = () => {
    // In a real app, this would redirect to a checkout page
    alert('Checkout functionality would be implemented here!')
    clearCart()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => (
            <div
              key={`${item.id}-${item.size}-${item.color}-${index}`}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col sm:flex-row gap-4"
            >
              <div className="relative w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                {item.size && (
                  <p className="text-gray-600 mb-1">
                    <span className="font-medium">Size:</span> {item.size}
                  </p>
                )}
                {item.color && (
                  <p className="text-gray-600 mb-1">
                    <span className="font-medium">Color:</span> {item.color}
                  </p>
                )}
                <p className="text-lg font-bold text-primary-600 mt-2">
                  ${item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeItem(item.id, item.size, item.color)}
                  className="text-red-500 hover:text-red-700 mb-4"
                >
                  <FiTrash2 size={20} />
                </button>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1, item.size, item.color)
                    }
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <FiMinus size={16} />
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1, item.size, item.color)
                    }
                    className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
                <p className="text-lg font-bold mt-2">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">$10.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">
                  ${(getTotalPrice() * 0.08).toFixed(2)}
                </span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-primary-600">
                  ${(getTotalPrice() + 10 + getTotalPrice() * 0.08).toFixed(2)}
                </span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-primary-600 text-white py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors mb-4"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={() => router.push('/products')}
              className="w-full border-2 border-primary-600 text-primary-600 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

