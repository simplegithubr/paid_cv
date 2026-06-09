'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProfessionalPaymentPage() {
  const router = useRouter();
  const [transactionId, setTransactionId] = useState('');
  const [senderNumber, setSenderNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('jazzcash');
  const [loading, setLoading] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading('processing');

    // Validate inputs
    if (!transactionId || transactionId.length < 5) {
      alert('Please enter a valid transaction ID');
      setLoading('');
      return;
    }

    if (!senderNumber || senderNumber.length < 10) {
      alert('Please enter a valid phone number');
      setLoading('');
      return;
    }

    // Generate unique access token
    const accessToken = `prof_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Save transaction details (for verification later)
    const transactionData = {
      token: accessToken,
      transactionId: transactionId.toUpperCase(),
      senderNumber: senderNumber,
      paymentMethod: paymentMethod,
      amount: 300,
      package: 'professional',
      timestamp: Date.now(),
      verified: false,
      date: new Date().toISOString()
    };

    // Store in localStorage (in production, this would be database)
    const transactions = JSON.parse(localStorage.getItem('cv_transactions') || '[]');
    transactions.push(transactionData);
    localStorage.setItem('cv_transactions', JSON.stringify(transactions));

    setLoading('redirecting');

    // Simulate processing time
    setTimeout(() => {
      // Redirect to CV maker with token
      router.push(`/professional?token=${accessToken}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold mb-6"
        >
          ← Back to Home
        </Link>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2">Professional CV</h1>
            <p className="text-green-100 text-lg">Complete your payment</p>
            <div className="mt-4 text-3xl font-bold">Rs 300</div>
          </div>

          <div className="p-6 md:p-8">
            {/* Step 1: Payment Instructions */}
            <div className="bg-green-50 border-2 border-green-300 rounded-2xl p-6 mb-8">
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <span className="text-3xl">💳</span>
                Step 1: Make Payment
              </h2>

              <div className="space-y-4">
                <div className="bg-white rounded-xl p-5 border-2 border-green-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg">JazzCash</h3>
                    <span className="text-3xl">💳</span>
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">03287099054</div>
                  <p className="text-sm text-gray-600">Send exactly <strong>Rs 300</strong></p>
                  <p className="text-xs text-gray-500 mt-2">Account Title: Sagar Hussain</p>
                </div>

                <div className="bg-white rounded-xl p-5 border-2 border-green-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg">EasyPaisa</h3>
                    <span className="text-3xl">💰</span>
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">03287099054</div>
                  <p className="text-sm text-gray-600">Send exactly <strong>Rs 300</strong></p>
                  <p className="text-xs text-gray-500 mt-2">Account Title: Sagar Hussain</p>
                </div>
              </div>

              <div className="mt-4 bg-yellow-100 border border-yellow-300 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  💡 <strong>Tip:</strong> Keep your transaction SMS or screenshot ready!
                </p>
              </div>
            </div>

            {/* Step 2: Submit Transaction Details */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-3xl">📝</span>
                Step 2: Confirm Payment
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Payment Method Selection */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-3">
                    Payment Method Used *
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div
                      onClick={() => setPaymentMethod('jazzcash')}
                      className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === 'jazzcash'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">💳</div>
                      <div className="font-semibold">JazzCash</div>
                    </div>

                    <div
                      onClick={() => setPaymentMethod('easypaisa')}
                      className={`cursor-pointer p-4 border-2 rounded-xl transition-all ${
                        paymentMethod === 'easypaisa'
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">💰</div>
                      <div className="font-semibold">EasyPaisa</div>
                    </div>
                  </div>
                </div>

                {/* Transaction ID */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2">
                    Transaction ID / Reference Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g., TXN123456789 or JC1234567890"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 text-lg"
                  />
                  <p className="text-sm text-gray-600 mt-2">
                    📱 Check your SMS or transaction history in the app
                  </p>
                </div>

                {/* Sender Number */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2">
                    Your Phone Number (used for payment) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-green-500 text-lg"
                  />
                  <p className="text-sm text-gray-600 mt-2">
                    ℹ️ Must match the number you paid from
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading !== ''}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold text-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading === 'processing' && '⏳ Verifying...'}
                  {loading === 'redirecting' && '✅ Access Granted! Redirecting...'}
                  {loading === '' && '🚀 Get Instant Access'}
                </button>
              </form>
            </div>

            {/* Important Notes */}
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-300 rounded-xl p-4">
                <h3 className="font-bold text-blue-900 mb-2">✨ What happens next?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>✓ You get <strong>instant access</strong> to CV maker</li>
                  <li>✓ Create your professional CV immediately</li>
                  <li>✓ Download PDF as many times as you want</li>
                  <li>✓ We verify your payment within 24 hours</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4">
                <h3 className="font-bold text-yellow-900 mb-2">⚠️ Important</h3>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• All transactions are verified within 24 hours</li>
                  <li>• Fake transaction IDs will result in account suspension</li>
                  <li>• Make sure the amount is exactly Rs 300</li>
                  <li>• Keep your transaction SMS/screenshot safe</li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-300 rounded-xl p-4">
                <h3 className="font-bold text-green-900 mb-2">🎯 Why Trust Us?</h3>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>✓ Instant access - no waiting</li>
                  <li>✓ Professional CV templates</li>
                  <li>✓ Unlimited downloads</li>
                  <li>✓ Secure payment verification</li>
                </ul>
              </div>
            </div>

            {/* Demo Link */}
            <div className="mt-6 text-center">
              <Link
                href="/demo/professional"
                className="text-green-600 hover:text-green-700 font-semibold inline-flex items-center gap-2"
              >
                <span>👁️</span> View Demo Before Paying
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
