/**
 * CVPreview Component - MODERN 2-COLUMN LAYOUT
 *
 * Left Sidebar: Contact info + Social links
 * Right Side: Main content (Summary, Skills, Experience, etc.)
 */

import SkillRing from './SkillRing';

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

interface CVPreviewProps {
  data: CVData;
  isPaid?: boolean; // Add payment status prop
}

export default function CVPreview({ data, isPaid = false }: CVPreviewProps) {
  const skillCount = data.skills.filter(s => s.name).length;
  const useCompactSkills = skillCount > 6;

  return (
    <div
      id="executive-cv-preview"
      style={{
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        margin: '0 auto',
        overflow: 'hidden',
        width: '100%',
        maxWidth: '794px',
        height: 'auto',
        minHeight: '1123px',
        fontFamily: 'Arial, sans-serif',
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
                PAY Rs 600 TO REMOVE WATERMARK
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
            Rs 600 TO UNLOCK
          </div>
        </>
      )}

      <div style={{ display: 'flex', height: '100%' }}>

        {/* ========== LEFT SIDEBAR - 35% ========== */}
        <div
          style={{
            width: '35%',
            color: '#ffffff',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            background: `linear-gradient(180deg, ${data.themeColor} 0%, ${data.themeColor}dd 100%)`,
          }}
        >
          {/* Profile Image */}
          <div style={{ marginBottom: '24px' }}>
            {data.profileImage ? (
              <div style={{ position: 'relative', margin: '0 auto', width: '128px', height: '128px' }}>
                <div
                  style={{
                    position: 'absolute',
                    inset: '0',
                    borderRadius: '50%',
                    filter: 'blur(12px)',
                    opacity: '0.6',
                    background: 'linear-gradient(135deg, #fbbf24, #f59e0b, #ef4444)',
                  }}
                ></div>
                <img
                  src={data.profileImage}
                  alt="Profile"
                  style={{
                    position: 'relative',
                    width: '128px',
                    height: '128px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid #ffffff',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    margin: '0 auto',
                    display: 'block'
                  }}
                />
              </div>
            ) : (
              <div
                style={{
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
                }}
              >
                <span style={{ color: '#ffffff', fontSize: '12px', fontWeight: '600' }}>Photo</span>
              </div>
            )}
          </div>

          {/* CONTACT INFORMATION */}
          {(data.email || data.phone) && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                📞 CONTACT
              </h2>
              <div style={{ fontSize: '14px' }}>
                {data.email && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Email</p>
                    <p style={{ fontSize: '12px', wordBreak: 'break-word' }}>{data.email}</p>
                  </div>
                )}
                {data.phone && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Phone</p>
                    <p style={{ fontSize: '12px' }}>{data.phone}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PERSONAL INFO */}
          {(data.city || data.country || data.status || data.location) && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                📋 INFO
              </h2>
              <div style={{ fontSize: '14px' }}>
                {data.city && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>City</p>
                    <p style={{ fontSize: '12px' }}>{data.city}</p>
                  </div>
                )}
                {data.country && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Country</p>
                    <p style={{ fontSize: '12px' }}>{data.country}</p>
                  </div>
                )}
                {data.status && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Status</p>
                    <p style={{ fontSize: '12px' }}>{data.status}</p>
                  </div>
                )}
                {data.location && (
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '12px'
                  }}>
                    <p style={{ fontSize: '12px', opacity: '0.8', fontWeight: '600' }}>Address</p>
                    <p style={{ fontSize: '12px' }}>{data.location}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SOCIAL LINKS */}
          {(data.website || data.github || data.linkedin || data.facebook) && (
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                🔗 LINKS
              </h2>
              <div style={{ fontSize: '12px' }}>
                {data.website && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '8px'
                  }}>
                    <span>🌐</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.website}</span>
                  </div>
                )}
                {data.github && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '8px'
                  }}>
                    <span>💻</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.github}</span>
                  </div>
                )}
                {data.linkedin && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '8px'
                  }}>
                    <span>💼</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.linkedin}</span>
                  </div>
                )}
                {data.facebook && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '8px'
                  }}>
                    <span>📘</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{data.facebook}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* LANGUAGES in Sidebar */}
          {data.languages.some(l => l.name) && (
            <div>
              <h2 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                🌐 LANGUAGES
              </h2>
              <div>
                {data.languages.filter(l => l.name).map((lang, index) => (
                  <div key={index} style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '8px'
                  }}>
                    <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{lang.name}</p>
                    <p style={{ fontSize: '12px', opacity: '0.9' }}>{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ========== RIGHT CONTENT - 65% ========== */}
        <div style={{
          width: '65%',
          background: 'linear-gradient(to bottom right, #f9fafb, #ffffff)',
          padding: '24px',
          overflowY: 'auto'
        }}>

          {/* Name and Title */}
          <div style={{ marginBottom: '20px' }}>
            {data.name && (
              <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{data.name}</h1>
            )}
            {data.title && (
              <p style={{ fontSize: '16px', fontWeight: '600', color: data.themeColor }}>
                {data.title}
              </p>
            )}
          </div>

          {/* Professional Summary */}
          {data.summary && (
            <div style={{ marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${data.themeColor}`,
                  color: data.themeColor
                }}
              >
                <span style={{ fontSize: '14px' }}>💼</span> SUMMARY
              </h2>
              <p style={{ fontSize: '12px', color: '#374151', lineHeight: '1.6' }}>{data.summary}</p>
            </div>
          )}

          {/* EDUCATION */}
          {data.education.some(e => e.degree) && (
            <div style={{ marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${data.themeColor}`,
                  color: data.themeColor
                }}
              >
                <span style={{ fontSize: '14px' }}>🎓</span> EDUCATION
              </h2>
              <div>
                {data.education.filter(e => e.degree).map((edu, index) => (
                  <div
                    key={index}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '8px',
                      borderLeft: `4px solid ${data.themeColor}`,
                      background: 'linear-gradient(to right, #f3e8ff, #dbeafe)',
                      padding: '12px',
                      marginBottom: '8px'
                    }}
                  >
                    <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '14px' }}>{edu.degree}</h3>
                    <p style={{ fontSize: '12px', color: '#4b5563', fontWeight: '600' }}>{edu.institution}</p>
                    <p style={{ fontSize: '10px', color: '#6b7280' }}>📅 {edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPERIENCE */}
          {data.experience.some(e => e.position) && (
            <div style={{ marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${data.themeColor}`,
                  color: data.themeColor
                }}
              >
                <span style={{ fontSize: '14px' }}>💼</span> EXPERIENCE
              </h2>
              <div>
                {data.experience.filter(e => e.position).map((exp, index) => (
                  <div
                    key={index}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '8px',
                      borderLeft: `4px solid ${data.themeColor}`,
                      background: 'linear-gradient(to right, #fff7ed, #fce7f3)',
                      padding: '12px',
                      marginBottom: '8px'
                    }}
                  >
                    <h3 style={{ fontWeight: 'bold', color: '#1f2937', fontSize: '14px' }}>{exp.position}</h3>
                    <p style={{ fontWeight: '600', fontSize: '12px', color: data.themeColor }}>
                      {exp.company}
                    </p>
                    <p style={{ fontSize: '10px', color: '#6b7280', marginBottom: '4px' }}>📅 {exp.duration}</p>
                    <p style={{ fontSize: '11px', color: '#374151', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SKILLS - Compact Circles */}
          {data.skills.some(s => s.name) && (
            <div style={{ marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${data.themeColor}`,
                  color: data.themeColor
                }}
              >
                <span style={{ fontSize: '14px' }}>⚡</span> SKILLS
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: useCompactSkills ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)',
                  gap: '12px',
                  background: 'linear-gradient(to bottom right, #dbeafe, #f3e8ff, #fce7f3)',
                  padding: '12px',
                  borderRadius: '8px'
                }}
              >
                {data.skills.filter(s => s.name).map((skill, index) => (
                  <SkillRing
                    key={index}
                    skill={skill.name}
                    level={skill.level}
                    color={data.themeColor}
                    size={useCompactSkills ? 'small' : 'medium'}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ACHIEVEMENTS / CERTIFICATES */}
          {data.achievements && (
            <div style={{ marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  paddingBottom: '4px',
                  borderBottom: `2px solid ${data.themeColor}`,
                  color: data.themeColor
                }}
              >
                <span style={{ fontSize: '14px' }}>🏆</span> ACHIEVEMENTS / CERTIFICATES
              </h2>
              <div style={{
                background: 'linear-gradient(to bottom right, #f0fdf4, #dcfce7, #d1fae5)',
                borderRadius: '8px',
                borderLeft: `4px solid ${data.themeColor}`,
                padding: '12px'
              }}>
                <p style={{ fontSize: '11px', color: '#374151', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                  {data.achievements}
                </p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!data.name && !data.title && (
            <div style={{ textAlign: 'center', color: '#9ca3af', marginTop: '64px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>✨</div>
              <p style={{ fontSize: '16px', fontWeight: '600' }}>Form mein information dalein</p>
              <p style={{ fontSize: '12px' }}>Modern 2-column CV yahan dikhega</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
