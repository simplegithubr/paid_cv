'use client';

import Link from 'next/link';
import SkillRing from '@/app/components/executive/SkillRing';

export default function ExecutiveDemoPage() {
  const demoData = {
    name: 'Ali Hassan',
    title: 'Senior Software Engineer',
    email: 'ali.hassan@email.com',
    phone: '+92 333 5551234',
    city: 'Islamabad',
    country: 'Pakistan',
    status: 'Available for Hire',
    website: 'www.alihassan.dev',
    github: 'github.com/alihassan',
    linkedin: 'linkedin.com/in/alihassan',
    profileImage: '',
    summary: 'Experienced software engineer with 5+ years in full-stack development. Specialized in building scalable web applications using modern technologies.',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Node.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Docker', level: 70 },
    ],
    languages: [
      { name: 'English', level: 'Fluent' },
      { name: 'Urdu', level: 'Native' },
    ],
    education: [
      {
        degree: 'MS Computer Science',
        institution: 'NUST Islamabad',
        year: '2017-2019',
      },
    ],
    experience: [
      {
        position: 'Senior Software Engineer',
        company: 'Tech Innovators Inc',
        duration: '2021-Present',
        description: 'Leading development team of 5 engineers. Architecting and implementing microservices-based solutions.',
      },
    ],
    achievements: 'AWS Certified Solutions Architect\nHackathon Winner 2023\nPublished research paper on AI',
    themeColor: '#3b82f6',
  };

  const skillCount = demoData.skills.length;
  const useCompactSkills = skillCount > 6;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Executive CV - Demo</h1>
            <p className="text-sm text-gray-600">Premium customizable template - Rs 600</p>
          </div>
          <Link href="/" className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <p className="text-purple-800 text-sm">
            📌 This is a demo CV showing what the Executive template looks like with all features: color picker, skill rings, social links, and more.
            <span className="font-semibold ml-1">Pay Rs 600 to create your own and download PDF</span>
          </p>
        </div>

        <div style={{
          width: '794px',
          height: '1123px',
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#ffffff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          margin: '0 auto',
          overflow: 'hidden',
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
                PAY Rs 600 TO USE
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
            {/* Left Sidebar */}
            <div style={{
              width: '35%',
              color: '#ffffff',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              background: `linear-gradient(180deg, ${demoData.themeColor} 0%, ${demoData.themeColor}dd 100%)`,
            }}>
              {/* Profile Image */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{
                  width: '128px',
                  height: '128px',
                  borderRadius: '50%',
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '4px solid #ffffff',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b, #ef4444)',
                }}>
                  <span style={{ color: '#ffffff', fontSize: '12px', fontWeight: '600' }}>Photo</span>
                </div>
              </div>

              {/* Contact */}
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' }}>
                  📞 CONTACT
                </h2>
                <div style={{ fontSize: '14px' }}>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Email</p>
                    <p style={{ fontSize: '12px', wordBreak: 'break-word' }}>{demoData.email}</p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Phone</p>
                    <p style={{ fontSize: '12px' }}>{demoData.phone}</p>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' }}>
                  📋 INFO
                </h2>
                <div style={{ fontSize: '14px' }}>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>City</p>
                    <p style={{ fontSize: '12px' }}>{demoData.city}</p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Country</p>
                    <p style={{ fontSize: '12px' }}>{demoData.country}</p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Status</p>
                    <p style={{ fontSize: '12px' }}>{demoData.status}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div style={{ marginBottom: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' }}>
                  🔗 LINKS
                </h2>
                <div style={{ fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '8px' }}>
                    <span>🌐</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{demoData.website}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '8px' }}>
                    <span>💻</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{demoData.github}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '8px' }}>
                    <span>💼</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{demoData.linkedin}</span>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px', paddingBottom: '8px', borderBottom: '2px solid rgba(255, 255, 255, 0.3)' }}>
                  🌐 LANGUAGES
                </h2>
                <div>
                  {demoData.languages.map((lang, index) => (
                    <div key={index} style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(4px)', borderRadius: '8px', padding: '8px', marginBottom: '8px' }}>
                      <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{lang.name}</p>
                      <p style={{ fontSize: '12px', opacity: '0.9' }}>{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div style={{ width: '65%', background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)', padding: '24px', overflowY: 'auto' }}>
              {/* Name and Title */}
              <div style={{ marginBottom: '20px' }}>
                <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{demoData.name}</h1>
                <p style={{ fontSize: '16px', fontWeight: '600', color: demoData.themeColor }}>{demoData.title}</p>
              </div>

              {/* Summary */}
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '4px', borderBottom: `2px solid ${demoData.themeColor}`, color: demoData.themeColor }}>
                  <span style={{ fontSize: '14px' }}>💼</span> SUMMARY
                </h2>
                <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.6' }}>{demoData.summary}</p>
              </div>

              {/* Education */}
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '4px', borderBottom: `2px solid ${demoData.themeColor}`, color: demoData.themeColor }}>
                  <span style={{ fontSize: '14px' }}>🎓</span> EDUCATION
                </h2>
                {demoData.education.map((edu, index) => (
                  <div key={index} style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', borderLeft: `4px solid ${demoData.themeColor}`, background: 'linear-gradient(to right, #f3e8ff, #dbeafe)', padding: '12px', marginBottom: '8px' }}>
                    <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '14px' }}>{edu.degree}</h3>
                    <p style={{ fontSize: '12px', color: '#4b5563', fontWeight: '600' }}>{edu.institution}</p>
                    <p style={{ fontSize: '10px', color: '#6b7280' }}>📅 {edu.year}</p>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '4px', borderBottom: `2px solid ${demoData.themeColor}`, color: demoData.themeColor }}>
                  <span style={{ fontSize: '14px' }}>💼</span> EXPERIENCE
                </h2>
                {demoData.experience.map((exp, index) => (
                  <div key={index} style={{ position: 'relative', overflow: 'hidden', borderRadius: '8px', borderLeft: `4px solid ${demoData.themeColor}`, background: 'linear-gradient(to right, #fff7ed, #fce7f3)', padding: '12px', marginBottom: '8px' }}>
                    <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '14px' }}>{exp.position}</h3>
                    <p style={{ fontWeight: '600', fontSize: '12px', color: demoData.themeColor }}>{exp.company}</p>
                    <p style={{ fontSize: '10px', color: '#6b7280', marginBottom: '4px' }}>📅 {exp.duration}</p>
                    <p style={{ fontSize: '11px', color: '#374151', lineHeight: '1.6' }}>{exp.description}</p>
                  </div>
                ))}
              </div>

              {/* Skills with Circular Rings */}
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '4px', borderBottom: `2px solid ${demoData.themeColor}`, color: demoData.themeColor }}>
                  <span style={{ fontSize: '14px' }}>⚡</span> SKILLS
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: useCompactSkills ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)', gap: '12px', background: 'linear-gradient(to bottom right, #dbeafe, #f3e8ff, #fce7f3)', padding: '12px', borderRadius: '8px' }}>
                  {demoData.skills.map((skill, index) => (
                    <SkillRing
                      key={index}
                      skill={skill.name}
                      level={skill.level}
                      color={demoData.themeColor}
                      size={useCompactSkills ? 'small' : 'medium'}
                    />
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '4px', borderBottom: `2px solid ${demoData.themeColor}`, color: demoData.themeColor }}>
                  <span style={{ fontSize: '14px' }}>🏆</span> ACHIEVEMENTS / CERTIFICATES
                </h2>
                <div style={{ background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7, #d1fae5)', borderRadius: '8px', borderLeft: `4px solid ${demoData.themeColor}`, padding: '12px' }}>
                  <p style={{ fontSize: '11px', color: '#374151', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{demoData.achievements}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/executive" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-lg hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 font-semibold text-lg">
            Create Your Executive CV - Rs 600
          </Link>
        </div>
      </div>
    </div>
  );
}
