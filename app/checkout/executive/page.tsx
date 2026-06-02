'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ExecutiveCheckout() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'jazzcash',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (replace with actual payment gateway later)
    setTimeout(() => {
      alert('✅ Payment request received!\n\nWe will contact you shortly at:\n' + formData.phone + '\n\nPlease keep your JazzCash/EasyPaisa ready for Rs 600.');
      setIsSubmitting(false);

      // For demo purposes, redirect with paid=true
      // In production, this should only happen after actual payment
      // router.push('/executive?paid=true');
    }, 1500);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi! I want to buy Executive CV Template (Rs 600)\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPayment Method: ${formData.paymentMethod}`
    );
    // Replace with your WhatsApp number
    window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-purple-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="text-purple-600 hover:text-purple-700 font-semibold">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 p-8 text-white relative overflow-hidden">
            {/* Premium Badge */}
            <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
              ⭐ PREMIUM
            </div>

            <h1 className="text-4xl font-bold mb-2">Executive CV Template</h1>
            <p className="text-purple-100 text-lg">Premium Customizable Template</p>

            <div className="mt-6 bg-white/20 backdrop-blur-lg rounded-xl p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-purple-100 mb-1">Total Amount</p>
                  <p className="text-5xl font-bold">Rs 600</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-purple-100 mb-2">✓ Color picker customization</p>
                  <p className="text-sm text-purple-100 mb-2">✓ Modern icons & layout</p>
                  <p className="text-sm text-purple-100 mb-2">✓ Professional summary</p>
                  <p className="text-sm text-purple-100">✓ Languages & achievements</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="03XX-XXXXXXX"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Preferred Payment Method *
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div
                    onClick={() => setFormData({ ...formData, paymentMethod: 'jazzcash' })}
                    className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === 'jazzcash'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">💳</div>
                    <div className="font-semibold text-gray-800">JazzCash</div>
                  </div>

                  <div
                    onClick={() => setFormData({ ...formData, paymentMethod: 'easypaisa' })}
                    className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === 'easypaisa'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">💰</div>
                    <div className="font-semibold text-gray-800">EasyPaisa</div>
                  </div>

                  <div
                    onClick={() => setFormData({ ...formData, paymentMethod: 'bank' })}
                    className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === 'bank'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">🏦</div>
                    <div className="font-semibold text-gray-800">Bank Transfer</div>
                  </div>

                  <div
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                      formData.paymentMethod === 'card'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">💳</div>
                    <div className="font-semibold text-gray-800">Credit/Debit Card</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '⏳ Processing...' : '✅ Submit Payment Request'}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <span>📱</span> Pay via WhatsApp
                </button>
              </div>
            </form>

            {/* Info Box */}
            <div className="mt-8 bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
              <h3 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">ℹ️</span>
                How it works
              </h3>
              <ol className="space-y-2 text-sm text-purple-800">
                <li className="flex gap-2">
                  <span className="font-bold">1.</span>
                  <span>Submit your details above or contact via WhatsApp</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">2.</span>
                  <span>We'll send you payment instructions</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">3.</span>
                  <span>Complete payment (Rs 600) via your chosen method</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">4.</span>
                  <span>Receive your personalized access link within 5 minutes</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-bold">5.</span>
                  <span>Create and download your professional CV with custom colors!</span>
                </li>
              </ol>
            </div>

            {/* Demo Link */}
            <div className="mt-6 text-center">
              <Link
                href="/demo/executive"
                className="text-purple-600 hover:text-purple-700 font-semibold inline-flex items-center gap-2"
              >
                <span>👁️</span> View Demo Before Purchase
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
