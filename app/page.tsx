'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header with Glassmorphism */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            Professional CV Maker
          </h1>
          <p className="text-purple-200 text-lg">Create stunning CVs in minutes - Choose your perfect template</p>
        </div>
      </div>

      {/* Hero Section - Modern Gradient */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl shadow-2xl p-12 text-white text-center mb-16 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-6xl font-bold mb-6 animate-fade-in">Build Your Dream CV Today</h2>
            <p className="text-2xl mb-10 text-purple-100">Professional templates designed by experts. Stand out from the crowd.</p>
            <div className="flex justify-center gap-6 flex-wrap">
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4 transform hover:scale-105 transition-all duration-300 border border-white/30">
                <div className="text-4xl font-bold">3</div>
                <div className="text-sm mt-1">Premium Templates</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4 transform hover:scale-105 transition-all duration-300 border border-white/30">
                <div className="text-4xl font-bold">1</div>
                <div className="text-sm mt-1">Free Option</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4 transform hover:scale-105 transition-all duration-300 border border-white/30">
                <div className="text-4xl font-bold">PDF</div>
                <div className="text-sm mt-1">Instant Download</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Select Your CV Template
          </h2>
          <p className="text-xl text-purple-200">
            Professional templates designed to help you stand out
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Basic CV - Free */}
          <div
            onClick={() => router.push('/basic')}
            className="group bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 cursor-pointer overflow-hidden border border-white/20 hover:border-blue-400/50"
          >
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 text-white relative overflow-hidden">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">Basic CV</h3>
                    <p className="text-blue-100">Simple & Clean</p>
                  </div>
                  <div className="bg-white text-blue-700 px-5 py-2 rounded-full font-bold shadow-lg">
                    FREE
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
                <div className="mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-blue-500/20 to-blue-700/20 rounded-2xl flex items-center justify-center mb-4 border border-blue-500/30 backdrop-blur-sm">
                    <div className="text-center">
                      <div className="text-7xl mb-3 animate-bounce">📝</div>
                      <p className="text-sm text-blue-200 font-semibold">Clean Simple Layout</p>
                    </div>
                  </div>
                </div>

                <h4 className="font-bold text-white mb-4 text-lg">Features:</h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>Simple clean design</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>Personal information section</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>Education & Work Experience</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>Skills section</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>Download as PDF</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-blue-400 font-bold text-lg">✓</span>
                    <span>100% Free forever</span>
                  </li>
                </ul>

                <div className="bg-blue-500/20 border border-blue-400/30 rounded-xl p-4 text-center mb-6 backdrop-blur-sm">
                  <p className="text-sm font-semibold text-blue-200">
                    Perfect for students and entry-level professionals
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push('/demo/basic');
                  }}
                  className="block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
                >
                  👁️ View Demo
                </button>
              </div>
            </div>

          {/* Professional CV - Rs 300 */}
          <div
            onClick={() => router.push('/professional')}
            className="group bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl hover:shadow-green-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 cursor-pointer overflow-hidden border border-white/20 hover:border-green-400/50"
          >
              <div className="bg-gradient-to-br from-green-600 to-green-800 p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">Professional CV</h3>
                    <p className="text-green-100">Clean & Modern Design</p>
                  </div>
                  <div className="bg-white text-green-700 px-5 py-2 rounded-full font-bold shadow-lg">
                    Rs 300
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
                <div className="mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-green-500/20 to-green-700/20 rounded-2xl flex items-center justify-center mb-4 border border-green-500/30 backdrop-blur-sm">
                    <div className="text-center">
                      <div className="text-7xl mb-3 animate-bounce">📄</div>
                      <p className="text-sm text-green-200 font-semibold">Dark Green Sidebar Layout</p>
                    </div>
                  </div>
                </div>

                <h4 className="font-bold text-white mb-4 text-lg">Features:</h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Dark green sidebar with white content area</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Profile image upload</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Skills with progress bars</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Education & Work Experience sections</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Fixed professional design</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-green-400 font-bold text-lg">✓</span>
                    <span>Download as PDF</span>
                  </li>
                </ul>

                <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4 text-center mb-6 backdrop-blur-sm">
                  <p className="text-sm font-semibold text-green-200">
                    Perfect for professionals seeking a clean, traditional look
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push('/checkout/professional');
                    }}
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-green-500/50 transform hover:scale-105"
                  >
                    🛒 Buy Now - Rs 300
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push('/demo/professional');
                    }}
                    className="block w-full text-center px-6 py-3 bg-green-500/20 border-2 border-green-400/50 text-green-200 rounded-xl hover:bg-green-500/30 font-semibold text-sm transition-all duration-300 transform hover:scale-105"
                  >
                    👁️ View Demo
                  </button>
                </div>
              </div>
            </div>

          {/* Executive CV - Rs 600 */}
          <div
            onClick={() => router.push('/executive')}
            className="group bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 cursor-pointer overflow-hidden border border-white/20 hover:border-purple-400/50 relative"
          >
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                ⭐ PREMIUM
              </div>

              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold mb-2">Executive CV</h3>
                    <p className="text-purple-100">Premium & Customizable</p>
                  </div>
                  <div className="bg-white text-purple-700 px-5 py-2 rounded-full font-bold shadow-lg">
                    Rs 600
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-slate-900/50 to-slate-800/50">
                <div className="mb-6">
                  <div className="w-full h-48 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mb-4 border border-purple-500/30 backdrop-blur-sm">
                    <div className="text-center">
                      <div className="text-7xl mb-3 animate-bounce">🎨</div>
                      <p className="text-sm text-purple-200 font-semibold">Customizable Color Theme</p>
                    </div>
                  </div>
                </div>

                <h4 className="font-bold text-white mb-4 text-lg">Features:</h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span><strong className="text-purple-300">Color Picker</strong> - Choose your own theme color</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Modern card-based layout with icons</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Visual skills with progress bars & graphs</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Professional Summary section</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Languages & Achievements sections</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Instant color theme updates</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-200">
                    <span className="text-purple-400 font-bold text-lg">✓</span>
                    <span>Download as PDF</span>
                  </li>
                </ul>

                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-4 text-center mb-6 backdrop-blur-sm">
                  <p className="text-sm font-semibold text-purple-200">
                    Ideal for executives who want a personalized, standout CV
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push('/checkout/executive');
                    }}
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-purple-500/50 transform hover:scale-105"
                  >
                    🛒 Buy Now - Rs 600
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push('/demo/executive');
                    }}
                    className="block w-full text-center px-6 py-3 bg-purple-500/20 border-2 border-purple-400/50 text-purple-200 rounded-xl hover:bg-purple-500/30 font-semibold text-sm transition-all duration-300 transform hover:scale-105"
                  >
                    👁️ View Demo
                  </button>
                </div>
              </div>
            </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-20 max-w-5xl mx-auto bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/20">
          <h3 className="text-4xl font-bold text-center text-white mb-8">
            Quick Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-white/20">
                  <th className="text-left py-4 px-6 text-purple-200 font-semibold">Feature</th>
                  <th className="text-center py-4 px-6 text-blue-300 font-semibold">Basic (FREE)</th>
                  <th className="text-center py-4 px-6 text-green-300 font-semibold">Professional (Rs 300)</th>
                  <th className="text-center py-4 px-6 text-purple-300 font-semibold">Executive (Rs 600)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Color Customization</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Profile Image</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Skills Section</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Professional Summary</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Languages Section</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Achievements Section</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">Modern Icons</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">❌</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-gray-200">PDF Download</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                  <td className="text-center py-4 px-6 text-2xl">✅</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer - Modern Dark Theme */}
      <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white py-16 mt-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Professional CV Maker</h3>
              <p className="text-gray-300 text-sm leading-relaxed">Create stunning CVs that help you stand out. Choose from our professionally designed templates.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-purple-300">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/basic" className="text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">→</span> Basic CV (Free)
                </Link></li>
                <li><Link href="/professional" className="text-gray-300 hover:text-green-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">→</span> Professional CV (Rs 300)
                </Link></li>
                <li><Link href="/executive" className="text-gray-300 hover:text-pink-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">→</span> Executive CV (Rs 600)
                </Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-purple-300">View Demos</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/demo/basic" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">👁️</span> Basic CV Demo
                </Link></li>
                <li><Link href="/demo/professional" className="text-gray-300 hover:text-green-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">👁️</span> Professional CV Demo
                </Link></li>
                <li><Link href="/demo/executive" className="text-gray-300 hover:text-purple-400 transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform">👁️</span> Executive CV Demo
                </Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2024 Professional CV Maker. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
