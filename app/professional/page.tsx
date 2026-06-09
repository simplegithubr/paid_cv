'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface Skill {
  name: string;
  level: number;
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
  address: string;
  profileImage: string;
  skills: Skill[];
  education: Education[];
  experience: Experience[];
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
          t.token === token && t.package === 'professional'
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
function ProfessionalCVContent() {
  const [isPaid, setIsPaid] = useState(false);

  const [cvData, setCvData] = useState<CVData>({
    name: '',
    title: '',
    email: '',
    phone: '',
    address: '',
    profileImage: '',
    skills: [{ name: '', level: 80 }],
    education: [{ degree: '', institution: '', year: '' }],
    experience: [{ position: '', company: '', duration: '', description: '' }],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCvData({
      ...cvData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCvData({ ...cvData, profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const addSkill = () => {
    setCvData({
      ...cvData,
      skills: [...cvData.skills, { name: '', level: 80 }],
    });
  };

  const updateSkill = (index: number, field: 'name' | 'level', value: string | number) => {
    const newSkills = [...cvData.skills];
    newSkills[index] = { ...newSkills[index], [field]: value };
    setCvData({ ...cvData, skills: newSkills });
  };

  const removeSkill = (index: number) => {
    setCvData({
      ...cvData,
      skills: cvData.skills.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { degree: '', institution: '', year: '' }],
    });
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const newEducation = [...cvData.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    setCvData({ ...cvData, education: newEducation });
  };

  const removeEducation = (index: number) => {
    setCvData({
      ...cvData,
      education: cvData.education.filter((_, i) => i !== index),
    });
  };

  const addExperience = () => {
    setCvData({
      ...cvData,
      experience: [...cvData.experience, { position: '', company: '', duration: '', description: '' }],
    });
  };

  const updateExperience = (index: number, field: keyof Experience, value: string) => {
    const newExperience = [...cvData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setCvData({ ...cvData, experience: newExperience });
  };

  const removeExperience = (index: number) => {
    setCvData({
      ...cvData,
      experience: cvData.experience.filter((_, i) => i !== index),
    });
  };

  const downloadPDF = async () => {
    // Check payment status first
    if (!isPaid) {
      alert('⚠️ Payment Required!\n\nPlease pay Rs 300 to download your CV without watermark.\n\nContact us to complete payment and get access link.');
      return;
    }

    const cvElement = document.getElementById('cv-preview');
    if (!cvElement) return;

    const canvas = await html2canvas(cvElement, {
      scale: 2,
      backgroundColor: '#ffffff',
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
    pdf.save('professional-cv.pdf');
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Payment Status Checker */}
      <Suspense fallback={null}>
        <PaymentChecker onPaidStatusChange={setIsPaid} />
      </Suspense>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Professional CV Maker</h1>
          <p className="text-gray-600">Premium Template - Rs 300</p>

          {!isPaid && (
            <div className="mt-4 max-w-2xl mx-auto bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-300 rounded-xl p-4 shadow-lg">
              <p className="text-orange-800 font-semibold mb-2">
                ⚠️ Trial Mode - Payment Required for PDF Download
              </p>
              <p className="text-sm text-orange-700 mb-3">
                You can preview and edit your CV, but payment is required to download as PDF.
              </p>
              <a
                href="/payment/professional"
                className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg"
              >
                🛒 Buy Now - Rs 300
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

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white p-6 rounded-lg shadow-lg max-h-[900px] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Apni Information Dalein</h2>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Basic Information</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={cvData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Professional Title</label>
                  <input
                    type="text"
                    name="title"
                    value={cvData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="Graphic Designer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={cvData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={cvData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={cvData.address}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                    placeholder="City, Country"
                  />
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-lg font-semibold text-gray-700">Skills</h3>
                  <button
                    onClick={addSkill}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    + Add Skill
                  </button>
                </div>

                {cvData.skills.map((skill, index) => (
                  <div key={index} className="space-y-2 p-3 bg-gray-50 rounded">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={skill.name}
                        onChange={(e) => updateSkill(index, 'name', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                        placeholder="Skill name"
                      />
                      <button
                        onClick={() => removeSkill(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Level: {skill.level}%</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={skill.level}
                        onChange={(e) => updateSkill(index, 'level', parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-lg font-semibold text-gray-700">Education</h3>
                  <button
                    onClick={addEducation}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    + Add Education
                  </button>
                </div>

                {cvData.education.map((edu, index) => (
                  <div key={index} className="space-y-2 p-3 bg-gray-50 rounded">
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Degree"
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Institution"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={edu.year}
                        onChange={(e) => updateEducation(index, 'year', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                        placeholder="Year"
                      />
                      <button
                        onClick={() => removeEducation(index)}
                        className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-lg font-semibold text-gray-700">Work Experience</h3>
                  <button
                    onClick={addExperience}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    + Add Experience
                  </button>
                </div>

                {cvData.experience.map((exp, index) => (
                  <div key={index} className="space-y-2 p-3 bg-gray-50 rounded">
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) => updateExperience(index, 'position', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Position"
                    />
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperience(index, 'company', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Company"
                    />
                    <input
                      type="text"
                      value={exp.duration}
                      onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Duration (e.g., 2020-2023)"
                    />
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(index, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                      placeholder="Job description"
                    />
                    <button
                      onClick={() => removeExperience(index)}
                      className="w-full px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={() => alert('Please contact us to purchase this premium template for Rs 300 and unlock PDF download.')}
                className="w-full bg-green-700 text-white py-4 rounded-lg hover:bg-green-800 transition-colors font-semibold text-lg"
              >
                🔒 Pay Rs 300 to Download PDF
              </button>
            </div>
          </div>

          {/* CV Preview Section */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Live Preview</h2>

            <div
              id="cv-preview"
              style={{
                width: '100%',
                maxWidth: '794px',
                height: 'auto',
                minHeight: '1123px',
                fontFamily: 'Arial, sans-serif',
                backgroundColor: '#ffffff',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                margin: '0 auto',
                position: 'relative'
              }}
            >
              {/* WATERMARK OVERLAY - Only show if NOT paid */}
              {!isPaid && (
                <>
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
                      UNPAID PREVIEW
                      <div style={{ fontSize: '40px', marginTop: '10px', color: 'rgba(255, 0, 0, 0.12)' }}>
                        PAY Rs 300 TO REMOVE WATERMARK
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
                    🔒 PREVIEW ONLY
                  </div>

                  <div style={{
                    position: 'absolute',
                    top: '20px',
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
                    NOT PAID
                  </div>

                  <div style={{
                    position: 'absolute',
                    bottom: '20px',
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
                    WATERMARK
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
                    Rs 300 TO UNLOCK
                  </div>
                </>
              )}

              <div style={{ display: 'flex', height: '100%' }}>
                {/* Left Sidebar - Dark Green */}
                <div style={{ width: '35%', backgroundColor: '#2d5f3f', color: '#ffffff', padding: '32px' }}>
                  {/* Profile Image */}
                  <div style={{ marginBottom: '24px' }}>
                    {cvData.profileImage ? (
                      <img
                        src={cvData.profileImage}
                        alt="Profile"
                        style={{
                          width: '128px',
                          height: '128px',
                          borderRadius: '50%',
                          margin: '0 auto',
                          objectFit: 'cover',
                          border: '4px solid #ffffff',
                          display: 'block'
                        }}
                      />
                    ) : (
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
                        <span style={{ color: '#4b5563', fontSize: '12px' }}>No Image</span>
                      </div>
                    )}
                  </div>

                  {/* Contact Section */}
                  <div style={{ marginBottom: '32px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '2px solid #ffffff', paddingBottom: '8px' }}>CONTACT</h2>
                    <div style={{ fontSize: '14px' }}>
                      {cvData.email && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontWeight: '600' }}>Email</p>
                          <p style={{ wordBreak: 'break-word' }}>{cvData.email}</p>
                        </div>
                      )}
                      {cvData.phone && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontWeight: '600' }}>Phone</p>
                          <p>{cvData.phone}</p>
                        </div>
                      )}
                      {cvData.address && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontWeight: '600' }}>Address</p>
                          <p>{cvData.address}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Skills Section */}
                  {cvData.skills.some(s => s.name) && (
                    <div>
                      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '2px solid #ffffff', paddingBottom: '8px' }}>SKILLS</h2>
                      <div>
                        {cvData.skills.filter(s => s.name).map((skill, index) => (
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
                  )}
                </div>

                {/* Right Content - White */}
                <div style={{ width: '65%', backgroundColor: '#ffffff', padding: '32px' }}>
                  {/* Name and Title */}
                  <div style={{ marginBottom: '32px' }}>
                    {cvData.name && (
                      <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{cvData.name}</h1>
                    )}
                    {cvData.title && (
                      <p style={{ fontSize: '20px', color: '#2d5f3f', fontWeight: '600' }}>{cvData.title}</p>
                    )}
                  </div>

                  {/* Education Section */}
                  {cvData.education.some(e => e.degree) && (
                    <div style={{ marginBottom: '32px' }}>
                      <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', borderBottom: '2px solid #2d5f3f', paddingBottom: '8px' }}>
                        EDUCATION
                      </h2>
                      <div>
                        {cvData.education.filter(e => e.degree).map((edu, index) => (
                          <div key={index} style={{ marginBottom: '16px' }}>
                            <h3 style={{ fontWeight: 'bold', color: '#1f2937' }}>{edu.degree}</h3>
                            <p style={{ color: '#4b5563' }}>{edu.institution}</p>
                            <p style={{ fontSize: '14px', color: '#6b7280' }}>{edu.year}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Work Experience Section */}
                  {cvData.experience.some(e => e.position) && (
                    <div>
                      <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', borderBottom: '2px solid #2d5f3f', paddingBottom: '8px' }}>
                        WORK EXPERIENCE
                      </h2>
                      <div>
                        {cvData.experience.filter(e => e.position).map((exp, index) => (
                          <div key={index} style={{ marginBottom: '24px' }}>
                            <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '18px' }}>{exp.position}</h3>
                            <p style={{ color: '#2d5f3f', fontWeight: '600' }}>{exp.company}</p>
                            <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>{exp.duration}</p>
                            <p style={{ color: '#374151', fontSize: '14px', whiteSpace: 'pre-line' }}>{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Empty State */}
                  {!cvData.name && !cvData.title && (
                    <div style={{ textAlign: 'center', color: '#9ca3af', marginTop: '80px' }}>
                      <p style={{ fontSize: '18px' }}>Form mein information dalein</p>
                      <p>Professional CV yahan dikhega</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== EXPORT WITH SUSPENSE BOUNDARY ==========
export default function ProfessionalCV() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-100 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ProfessionalCVContent />
    </Suspense>
  );
}
