/**
 * ========================================
 * EXECUTIVE CV MAKER - MAIN PAGE
 * ========================================
 *
 * Premium CV maker with customizable theme colors
 * Price: Rs 600
 *
 * Features:
 * - Color picker for personalized branding
 * - Circular skill indicators
 * - Modern card-based layout
 * - Professional sections with icons
 * - Live preview with instant updates
 * - PDF download functionality
 *
 * Architecture:
 * - CVForm: Handles all user inputs
 * - CVPreview: Displays live CV preview
 * - SkillRing: Circular progress indicators for skills
 */

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import CVForm from '../components/executive/CVForm';
import CVPreview from '../components/executive/CVPreview';

// ========== TYPE DEFINITIONS ==========
// TypeScript interfaces for type safety and better code documentation

interface Skill {
  name: string;
  level: number;
}

interface Language {
  name: string;
  level: string;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
}

interface Experience {
  position: string;
  company: string;
  duration: string;
  description: string;
}

interface CVData {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  city: string;
  country: string;
  status: string;
  website: string;
  github: string;
  linkedin: string;
  facebook: string;
  profileImage: string;
  summary: string;
  skills: Skill[];
  languages: Language[];
  education: Education[];
  experience: Experience[];
  achievements: string;
  themeColor: string;
}

// ========== PAYMENT CHECK COMPONENT ==========
function PaymentChecker({ onPaidStatusChange }: { onPaidStatusChange: (isPaid: boolean) => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check old ?paid=true system (for manual links)
    const paidParam = searchParams.get('paid');
    if (paidParam === 'true') {
      onPaidStatusChange(true);
      return;
    }

    // Check new token system (automated payment)
    const token = searchParams.get('token');
    if (token) {
      // Verify token in localStorage
      try {
        const transactions = JSON.parse(localStorage.getItem('cv_transactions') || '[]');
        const validTransaction = transactions.find((t: any) =>
          t.token === token && t.package === 'executive'
        );

        if (validTransaction) {
          onPaidStatusChange(true);

          // Optional: Log access for analytics
          console.log('Access granted via token:', token);
        }
      } catch (error) {
        console.error('Token verification error:', error);
      }
    }
  }, [searchParams, onPaidStatusChange]);

  return null;
}

// ========== MAIN COMPONENT ==========

function ExecutiveCVMakerContent() {

  /**
   * State Management
   *
   * cvData holds all the CV information
   * Default theme color is blue (#3b82f6)
   * Each array starts with one empty item for better UX
   * isPaid tracks payment status - can be set via URL param ?paid=true
   */
  const [isPaid, setIsPaid] = useState(false);

  const [cvData, setCvData] = useState<CVData>({
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    city: '',
    country: '',
    status: '',
    website: '',
    github: '',
    linkedin: '',
    facebook: '',
    profileImage: '',
    summary: '',
    skills: [{ name: '', level: 85 }],
    languages: [{ name: '', level: 'Native' }],
    education: [{ degree: '', institution: '', year: '' }],
    experience: [{ position: '', company: '', duration: '', description: '' }],
    achievements: '',
    themeColor: '#3b82f6', // Default blue color
  });

  /**
   * Handle CV Data Changes
   *
   * This function is passed to CVForm component
   * Updates the entire CV data state when user makes changes
   */
  const handleDataChange = (newData: CVData) => {
    setCvData(newData);
  };

  /**
   * Download CV as PDF
   *
   * Process:
   * 1. Check if user has paid
   * 2. Find the CV preview element by ID
   * 3. Convert it to canvas using html2canvas
   * 4. Convert canvas to image
   * 5. Create PDF and add the image
   * 6. Download the PDF file
   */
  const downloadPDF = async () => {
    // Check payment status first
    if (!isPaid) {
      alert('⚠️ Payment Required!\n\nPlease pay Rs 600 to download your CV without watermark.\n\nContact us to complete payment and get access link.');
      return;
    }

    // Get the CV preview element
    const cvElement = document.getElementById('executive-cv-preview');
    if (!cvElement) {
      alert('CV preview not found!');
      return;
    }

    try {
      // Convert HTML to canvas with high quality
      const canvas = await html2canvas(cvElement, {
        scale: 2, // Higher scale = better quality
        backgroundColor: '#ffffff',
        logging: false, // Disable console logs
      });

      // Convert canvas to image data
      const imgData = canvas.toDataURL('image/png');

      // Create PDF document (A4 size, portrait orientation)
      const pdf = new jsPDF('p', 'mm', 'a4');

      // Calculate dimensions to fit the image in PDF
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

      // Center the image horizontally
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      // Add image to PDF
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);

      // Download the PDF with a meaningful filename
      pdf.save(`${cvData.name || 'Executive'}-CV.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  // ========== RENDER ==========

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8 px-4">
      {/* Payment Status Checker */}
      <Suspense fallback={null}>
        <PaymentChecker onPaidStatusChange={setIsPaid} />
      </Suspense>

      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Executive CV Maker
          </h1>
          <p className="text-gray-600 text-lg">Premium Customizable Template - Rs 600</p>
          <p className="text-sm text-gray-500 mt-2">
            ✨ Personalize your CV with custom colors and professional design
          </p>

          {!isPaid && (
            <div className="mt-4 max-w-2xl mx-auto bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-300 rounded-xl p-4 shadow-lg">
              <p className="text-orange-800 font-semibold mb-2">
                ⚠️ Trial Mode - Payment Required for PDF Download
              </p>
              <p className="text-sm text-orange-700 mb-3">
                You can preview and customize your CV with the color picker, but payment is required to download as PDF.
              </p>
              <a
                href="/payment/executive"
                className="inline-block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                🛒 Buy Now - Rs 600
              </a>
            </div>
          )}

          {isPaid && (
            <div className="mt-4 max-w-2xl mx-auto bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 shadow-lg">
              <p className="text-green-800 font-semibold">
                ✅ Payment Verified - You can download your CV as PDF!
              </p>
            </div>
          )}
        </div>

        {/* Main Grid Layout - Form on Left, Preview on Right */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          {/* Left Side: Input Form */}
          <CVForm
            data={cvData}
            onDataChange={handleDataChange}
            onDownloadPDF={downloadPDF}
          />

          {/* Right Side: Live Preview */}
          <div className="bg-white p-6 rounded-xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Live Preview</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>Auto-updating</span>
              </div>
            </div>

            {/* CV Preview Component */}
            <div className="overflow-auto max-h-[900px] rounded-lg border-2 border-gray-200">
              <CVPreview data={cvData} isPaid={isPaid} />
            </div>
          </div>

        </div>

        {/* Footer Tips */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Pro Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <span className="text-2xl">🎨</span>
              <div>
                <p className="font-semibold">Choose Your Brand Color</p>
                <p className="text-gray-600">Pick a color that represents your industry or personal brand</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">📝</span>
              <div>
                <p className="font-semibold">Keep It Concise</p>
                <p className="text-gray-600">Focus on key achievements and relevant experience</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✨</span>
              <div>
                <p className="font-semibold">Professional Photo</p>
                <p className="text-gray-600">Use a high-quality, professional headshot</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ========== EXPORT WITH SUSPENSE BOUNDARY ==========
export default function ExecutiveCVMaker() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ExecutiveCVMakerContent />
    </Suspense>
  );
}
