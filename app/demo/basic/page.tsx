'use client';

import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Link from 'next/link';

export default function BasicDemoPage() {
  const cvRef = useRef<HTMLDivElement>(null);

  const demoData = {
    personalInfo: {
      fullName: 'Ahmed Khan',
      email: 'ahmed.khan@email.com',
      phone: '+92 300 1234567',
      address: 'Karachi, Pakistan',
    },
    education: [
      {
        degree: 'Bachelor of Computer Science',
        institution: 'University of Karachi',
        year: '2020-2024',
      },
    ],
    experience: [
      {
        position: 'Junior Web Developer',
        company: 'Tech Solutions Pvt Ltd',
        duration: '2024-Present',
        description: 'Developing responsive websites using React and Next.js. Working on client projects and maintaining existing applications.',
      },
    ],
    skills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Git'],
  };

  const handleDownload = async () => {
    if (!cvRef.current) return;

    try {
      const canvas = await html2canvas(cvRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save('basic-cv-demo.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Basic CV - Demo</h1>
            <p className="text-sm text-gray-600">Free template example</p>
          </div>
          <Link href="/" className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800 text-sm">
            📌 This is a demo CV showing what the Basic template looks like.
            <Link href="/basic" className="font-semibold underline ml-1">Click here to create your own CV</Link>
          </p>
        </div>

        <div className="flex justify-end mb-4">
          <button
            onClick={handleDownload}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
          >
            Download Demo PDF
          </button>
        </div>

        <div style={{ backgroundColor: '#ffffff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', borderRadius: '8px', overflow: 'hidden' }}>
          <div ref={cvRef} style={{ backgroundColor: '#ffffff', padding: '32px', width: '794px', minHeight: '1123px', fontFamily: 'Arial, sans-serif', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ borderBottom: '2px solid #1f2937', paddingBottom: '16px', marginBottom: '24px' }}>
              <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                {demoData.personalInfo.fullName}
              </h1>
              <div style={{ fontSize: '14px', color: '#4b5563' }}>
                <div style={{ marginBottom: '4px' }}>Email: {demoData.personalInfo.email}</div>
                <div style={{ marginBottom: '4px' }}>Phone: {demoData.personalInfo.phone}</div>
                <div style={{ marginBottom: '4px' }}>Address: {demoData.personalInfo.address}</div>
              </div>
            </div>

            {/* Education */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                EDUCATION
              </h2>
              {demoData.education.map((edu, index) => (
                <div key={index} style={{ marginBottom: '12px' }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>{edu.degree}</div>
                  <div style={{ color: '#374151' }}>{edu.institution}</div>
                  <div style={{ fontSize: '14px', color: '#4b5563' }}>{edu.year}</div>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                WORK EXPERIENCE
              </h2>
              {demoData.experience.map((exp, index) => (
                <div key={index} style={{ marginBottom: '16px' }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>{exp.position}</div>
                  <div style={{ color: '#374151' }}>{exp.company}</div>
                  <div style={{ fontSize: '14px', color: '#4b5563', marginBottom: '4px' }}>{exp.duration}</div>
                  <div style={{ fontSize: '14px', color: '#374151', marginTop: '4px' }}>{exp.description}</div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                SKILLS
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {demoData.skills.map((skill, index) => (
                  <span key={index} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', color: '#1f2937', borderRadius: '4px', fontSize: '14px' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/basic" className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-lg">
            Create Your Own Basic CV - FREE
          </Link>
        </div>
      </div>
    </div>
  );
}
