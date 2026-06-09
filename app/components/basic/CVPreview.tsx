'use client';

import { BasicCVData } from '@/app/basic/page';
import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface CVPreviewProps {
  cvData: BasicCVData;
}

export default function CVPreview({ cvData }: CVPreviewProps) {
  const cvRef = useRef<HTMLDivElement>(null);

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
      pdf.save(`${cvData.personalInfo.fullName || 'basic-cv'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="sticky top-8">
      <div className="mb-4 flex justify-end">
        <button
          onClick={handleDownload}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
        >
          Download PDF
        </button>
      </div>

      <div style={{ backgroundColor: '#ffffff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', borderRadius: '8px', overflow: 'hidden' }}>
        <div ref={cvRef} style={{ backgroundColor: '#ffffff', padding: '32px', width: '100%', maxWidth: '794px', minHeight: '1123px', fontFamily: 'Arial, sans-serif' }}>
          {/* Header */}
          <div style={{ borderBottom: '2px solid #1f2937', paddingBottom: '16px', marginBottom: '24px' }}>
            <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
              {cvData.personalInfo.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: '14px', color: '#4b5563' }}>
              {cvData.personalInfo.email && <div style={{ marginBottom: '4px' }}>Email: {cvData.personalInfo.email}</div>}
              {cvData.personalInfo.phone && <div style={{ marginBottom: '4px' }}>Phone: {cvData.personalInfo.phone}</div>}
              {cvData.personalInfo.address && <div style={{ marginBottom: '4px' }}>Address: {cvData.personalInfo.address}</div>}
            </div>
          </div>

          {/* Education */}
          {cvData.education.some(edu => edu.degree || edu.institution) && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                EDUCATION
              </h2>
              {cvData.education.map((edu, index) => (
                (edu.degree || edu.institution) && (
                  <div key={index} style={{ marginBottom: '12px' }}>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>{edu.degree}</div>
                    <div style={{ color: '#374151' }}>{edu.institution}</div>
                    {edu.year && <div style={{ fontSize: '14px', color: '#4b5563' }}>{edu.year}</div>}
                  </div>
                )
              ))}
            </div>
          )}

          {/* Experience */}
          {cvData.experience.some(exp => exp.position || exp.company) && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                WORK EXPERIENCE
              </h2>
              {cvData.experience.map((exp, index) => (
                (exp.position || exp.company) && (
                  <div key={index} style={{ marginBottom: '16px' }}>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>{exp.position}</div>
                    <div style={{ color: '#374151' }}>{exp.company}</div>
                    {exp.duration && <div style={{ fontSize: '14px', color: '#4b5563', marginBottom: '4px' }}>{exp.duration}</div>}
                    {exp.description && <div style={{ fontSize: '14px', color: '#374151', marginTop: '4px' }}>{exp.description}</div>}
                  </div>
                )
              ))}
            </div>
          )}

          {/* Skills */}
          {cvData.skills.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px', borderBottom: '1px solid #d1d5db', paddingBottom: '4px' }}>
                SKILLS
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {cvData.skills.map((skill, index) => (
                  <span key={index} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', color: '#1f2937', borderRadius: '4px', fontSize: '14px' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
