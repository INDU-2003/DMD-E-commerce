'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { FiUser, FiShoppingBag, FiHeart, FiSettings } from 'react-icons/fi'

export default function DashboardPage() {
  const router = useRouter()
  const { isAuthenticated, user } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Account</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Welcome back,</p>
              <p className="text-2xl font-bold">{user?.name}</p>
            </div>
            <FiUser className="text-primary-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => router.push('/cart')}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Shopping Cart</p>
              <p className="text-2xl font-bold">View Cart</p>
            </div>
            <FiShoppingBag className="text-primary-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Wishlist</p>
              <p className="text-2xl font-bold">0 Items</p>
            </div>
            <FiHeart className="text-primary-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Settings</p>
              <p className="text-2xl font-bold">Account</p>
            </div>
            <FiSettings className="text-primary-600" size={32} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Account Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Full Name
            </label>
            <p className="text-gray-900">{user?.name}</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email Address
            </label>
            <p className="text-gray-900">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

