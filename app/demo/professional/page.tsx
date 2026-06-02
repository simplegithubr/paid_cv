'use client';

import { useRef } from 'react';
import Link from 'next/link';

export default function ProfessionalDemoPage() {
  const cvRef = useRef<HTMLDivElement>(null);

  const demoData = {
    name: 'Sara Ahmed',
    title: 'Graphic Designer',
    email: 'sara.ahmed@email.com',
    phone: '+92 321 9876543',
    address: 'Lahore, Pakistan',
    profileImage: '',
    skills: [
      { name: 'Adobe Photoshop', level: 90 },
      { name: 'Illustrator', level: 85 },
      { name: 'UI/UX Design', level: 80 },
      { name: 'Figma', level: 75 },
    ],
    education: [
      {
        degree: 'Bachelor of Fine Arts',
        institution: 'National College of Arts',
        year: '2019-2023',
      },
    ],
    experience: [
      {
        position: 'Senior Graphic Designer',
        company: 'Creative Agency',
        duration: '2023-Present',
        description: 'Leading design projects for major brands. Creating visual concepts and brand identities.',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Professional CV - Demo</h1>
            <p className="text-sm text-gray-600">Premium template example - Rs 300</p>
          </div>
          <Link href="/" className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-green-800 text-sm">
            📌 This is a demo CV showing what the Professional template looks like.
            <span className="font-semibold ml-1">Pay Rs 300 to create your own and download PDF</span>
          </p>
        </div>

        <div style={{
          width: '794px',
          height: '1123px',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#ffffff',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          margin: '0 auto',
          position: 'relative'
        }}>
          {/* WATERMARK OVERLAY - Demo Protection */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              transform: 'rotate(-45deg)',
              fontSize: '80px',
              fontWeight: 'bold',
              color: 'rgba(255, 0, 0, 0.15)',
              textAlign: 'center',
              lineHeight: '1.2',
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
              userSelect: 'none',
              whiteSpace: 'nowrap'
            }}>
              DEMO ONLY
              <div style={{ fontSize: '40px', marginTop: '10px', color: 'rgba(255, 0, 0, 0.12)' }}>
                PAY Rs 300 TO USE
              </div>
            </div>
          </div>

          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            color: 'rgba(255, 0, 0, 0.4)',
            zIndex: 9999,
            pointerEvents: 'none',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            padding: '5px 10px',
            borderRadius: '4px',
            border: '2px solid rgba(255, 0, 0, 0.3)'
          }}>
            🔒 DEMO
          </div>

          <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            fontSize: '14px',
            fontWeight: 'bold',
            color: 'rgba(255, 0, 0, 0.4)',
            zIndex: 9999,
            pointerEvents: 'none',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            padding: '5px 10px',
            borderRadius: '4px',
            border: '2px solid rgba(255, 0, 0, 0.3)'
          }}>
            NOT FOR USE
          </div>

          <div style={{ display: 'flex', height: '100%' }}>
            {/* Left Sidebar - Dark Green */}
            <div style={{ width: '35%', backgroundColor: '#2d5f3f', color: '#ffffff', padding: '32px' }}>
              {/* Profile Image Placeholder */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{
                  width: '128px',
                  height: '128px',
                  borderRadius: '50%',
                  margin: '0 auto',
                  backgroundColor: '#d1d5db',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '4px solid #ffffff'
                }}>
                  <span style={{ color: '#4b5563', fontSize: '12px' }}>Photo</span>
                </div>
              </div>

              {/* Contact Section */}
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '2px solid #ffffff', paddingBottom: '8px' }}>CONTACT</h2>
                <div style={{ fontSize: '14px' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <p style={{ fontWeight: '600' }}>Email</p>
                    <p style={{ wordBreak: 'break-word' }}>{demoData.email}</p>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <p style={{ fontWeight: '600' }}>Phone</p>
                    <p>{demoData.phone}</p>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <p style={{ fontWeight: '600' }}>Address</p>
                    <p>{demoData.address}</p>
                  </div>
                </div>
              </div>

              {/* Skills Section */}
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '2px solid #ffffff', paddingBottom: '8px' }}>SKILLS</h2>
                <div>
                  {demoData.skills.map((skill, index) => (
                    <div key={index} style={{ marginBottom: '16px' }}>
                      <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{skill.name}</p>
                      <div style={{ width: '100%', backgroundColor: 'rgba(255, 255, 255, 0.3)', borderRadius: '9999px', height: '8px' }}>
                        <div
                          style={{
                            backgroundColor: '#ffffff',
                            height: '8px',
                            borderRadius: '9999px',
                            width: `${skill.level}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - White */}
            <div style={{ width: '65%', backgroundColor: '#ffffff', padding: '32px' }}>
              {/* Name and Title */}
              <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{demoData.name}</h1>
                <p style={{ fontSize: '20px', color: '#2d5f3f', fontWeight: '600' }}>{demoData.title}</p>
              </div>

              {/* Education Section */}
              <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', borderBottom: '2px solid #2d5f3f', paddingBottom: '8px' }}>
                  EDUCATION
                </h2>
                <div>
                  {demoData.education.map((edu, index) => (
                    <div key={index} style={{ marginBottom: '16px' }}>
                      <h3 style={{ fontWeight: 'bold', color: '#1f2937' }}>{edu.degree}</h3>
                      <p style={{ color: '#4b5563' }}>{edu.institution}</p>
                      <p style={{ fontSize: '14px', color: '#6b7280' }}>{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Experience Section */}
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', borderBottom: '2px solid #2d5f3f', paddingBottom: '8px' }}>
                  WORK EXPERIENCE
                </h2>
                <div>
                  {demoData.experience.map((exp, index) => (
                    <div key={index} style={{ marginBottom: '24px' }}>
                      <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '18px' }}>{exp.position}</h3>
                      <p style={{ color: '#2d5f3f', fontWeight: '600' }}>{exp.company}</p>
                      <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>{exp.duration}</p>
                      <p style={{ color: '#374151', fontSize: '14px' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/professional" className="inline-block px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-lg">
            Create Your Professional CV - Rs 300
          </Link>
        </div>
      </div>
    </div>
  );
}
