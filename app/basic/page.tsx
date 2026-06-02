'use client';

import { useState } from 'react';
import CVForm from '../components/basic/CVForm';
import CVPreview from '../components/basic/CVPreview';

export interface BasicCVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
  };
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
  experience: Array<{
    position: string;
    company: string;
    duration: string;
    description: string;
  }>;
  skills: string[];
}

export default function BasicCVPage() {
  const [cvData, setCvData] = useState<BasicCVData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
    },
    education: [{ degree: '', institution: '', year: '' }],
    experience: [{ position: '', company: '', duration: '', description: '' }],
    skills: [],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Basic CV Maker - Free</h1>
          <p className="text-sm text-gray-600">Create your professional CV for free</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CVForm cvData={cvData} setCvData={setCvData} />
          <CVPreview cvData={cvData} />
        </div>
      </div>
    </div>
  );
}
