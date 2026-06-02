/**
 * CVForm Component
 *
 * Input form for collecting user's CV data
 * Handles all user inputs and updates parent state
 *
 * Features:
 * - Color picker for theme customization
 * - Dynamic add/remove for skills, education, experience, languages
 * - Image upload with preview
 * - Clean, organized sections
 */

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

interface CVFormProps {
  data: CVData;
  onDataChange: (data: CVData) => void;
  onDownloadPDF: () => void;
}

export default function CVForm({ data, onDataChange, onDownloadPDF }: CVFormProps) {

  // ========== BASIC INFO HANDLERS ==========

  /**
   * Handle text input changes for basic fields
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onDataChange({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  /**
   * Handle profile image upload
   * Converts image to base64 for preview
   */
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onDataChange({ ...data, profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // ========== SKILLS HANDLERS ==========

  const addSkill = () => {
    onDataChange({
      ...data,
      skills: [...data.skills, { name: '', level: 85 }],
    });
  };

  const updateSkill = (index: number, field: 'name' | 'level', value: string | number) => {
    const newSkills = [...data.skills];
    newSkills[index] = { ...newSkills[index], [field]: value };
    onDataChange({ ...data, skills: newSkills });
  };

  const removeSkill = (index: number) => {
    onDataChange({
      ...data,
      skills: data.skills.filter((_, i) => i !== index),
    });
  };

  // ========== LANGUAGES HANDLERS ==========

  const addLanguage = () => {
    onDataChange({
      ...data,
      languages: [...data.languages, { name: '', level: 'Native' }],
    });
  };

  const updateLanguage = (index: number, field: 'name' | 'level', value: string) => {
    const newLanguages = [...data.languages];
    newLanguages[index] = { ...newLanguages[index], [field]: value };
    onDataChange({ ...data, languages: newLanguages });
  };

  const removeLanguage = (index: number) => {
    onDataChange({
      ...data,
      languages: data.languages.filter((_, i) => i !== index),
    });
  };

  // ========== EDUCATION HANDLERS ==========

  const addEducation = () => {
    onDataChange({
      ...data,
      education: [...data.education, { degree: '', institution: '', year: '' }],
    });
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const newEducation = [...data.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    onDataChange({ ...data, education: newEducation });
  };

  const removeEducation = (index: number) => {
    onDataChange({
      ...data,
      education: data.education.filter((_, i) => i !== index),
    });
  };

  // ========== EXPERIENCE HANDLERS ==========

  const addExperience = () => {
    onDataChange({
      ...data,
      experience: [...data.experience, { position: '', company: '', duration: '', description: '' }],
    });
  };

  const updateExperience = (index: number, field: keyof Experience, value: string) => {
    const newExperience = [...data.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    onDataChange({ ...data, experience: newExperience });
  };

  const removeExperience = (index: number) => {
    onDataChange({
      ...data,
      experience: data.experience.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-2xl max-h-[900px] overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Customize Your CV</h2>

      <div className="space-y-6">

        {/* ========== COLOR PICKER SECTION ========== */}
        <div className="p-5 bg-gradient-to-r from-purple-50 via-blue-50 to-pink-50 rounded-xl border-2 border-purple-200 shadow-sm">
          <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">🎨</span>
            Choose Your Theme Color
          </label>
          <div className="flex items-center gap-4">
            <input
              type="color"
              name="themeColor"
              value={data.themeColor}
              onChange={handleChange}
              className="w-24 h-14 rounded-lg cursor-pointer border-2 border-gray-300 shadow-md hover:shadow-lg transition-shadow"
            />
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Selected Color:</p>
              <p className="font-bold text-lg" style={{ color: data.themeColor }}>
                {data.themeColor}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            💡 Tip: Choose a color that matches your industry or personal brand
          </p>
        </div>

        {/* ========== BASIC INFORMATION SECTION ========== */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 border-b-2 border-gray-200 pb-2">
            📋 Basic Information
          </h3>

          {/* Profile Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {data.profileImage && (
              <img
                src={data.profileImage}
                alt="Preview"
                className="mt-3 w-20 h-20 rounded-full object-cover border-2 border-gray-300"
              />
            )}
          </div>

          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="John Doe"
            />
          </div>

          {/* Professional Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Professional Title *
            </label>
            <input
              type="text"
              name="title"
              value={data.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Senior Executive / CEO"
            />
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                name="phone"
                value={data.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="+91 1234567890"
              />
            </div>
          </div>

          {/* Location Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                name="city"
                value={data.city}
                onChange={handleChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Karachi"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input
                type="text"
                name="country"
                value={data.country}
                onChange={handleChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Pakistan"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <input
                type="text"
                name="status"
                value={data.status}
                onChange={handleChange}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Available"
              />
            </div>
          </div>

          {/* Social Links Section */}
          <div className="space-y-3 mt-4">
            <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              🔗 Social Links (Optional)
            </h4>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Website</label>
              <input
                type="url"
                name="website"
                value={data.website}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="https://yourwebsite.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">GitHub</label>
              <input
                type="url"
                name="github"
                value={data.github}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="https://github.com/username"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">LinkedIn</label>
              <input
                type="url"
                name="linkedin"
                value={data.linkedin}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Facebook</label>
              <input
                type="url"
                name="facebook"
                value={data.facebook}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="https://facebook.com/username"
              />
            </div>
          </div>

          {/* Location - Keep for backward compatibility */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Address (Optional)</label>
            <input
              type="text"
              name="location"
              value={data.location}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Complete address"
            />
          </div>

          {/* Professional Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Professional Summary
            </label>
            <textarea
              name="summary"
              value={data.summary}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              placeholder="Brief professional summary highlighting your expertise and career goals..."
            />
          </div>
        </div>

        {/* ========== SKILLS SECTION ========== */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-700">⚡ Skills</h3>
            <button
              onClick={addSkill}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              + Add Skill
            </button>
          </div>

          {data.skills.map((skill, index) => (
            <div key={index} className="space-y-2 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => updateSkill(index, 'name', e.target.value)}
                  className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="e.g., Project Management"
                />
                <button
                  onClick={() => removeSkill(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
                >
                  Remove
                </button>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1 font-medium">
                  Proficiency Level: {skill.level}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={skill.level}
                  onChange={(e) => updateSkill(index, 'level', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>
          ))}
        </div>

        {/* ========== LANGUAGES SECTION ========== */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-700">🌐 Languages</h3>
            <button
              onClick={addLanguage}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              + Add Language
            </button>
          </div>

          {data.languages.map((lang, index) => (
            <div key={index} className="flex gap-2 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <input
                type="text"
                value={lang.name}
                onChange={(e) => updateLanguage(index, 'name', e.target.value)}
                className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="e.g., English"
              />
              <select
                value={lang.level}
                onChange={(e) => updateLanguage(index, 'level', e.target.value)}
                className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option>Native</option>
                <option>Fluent</option>
                <option>Advanced</option>
                <option>Intermediate</option>
                <option>Basic</option>
              </select>
              <button
                onClick={() => removeLanguage(index)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* ========== EDUCATION SECTION ========== */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-700">🎓 Education</h3>
            <button
              onClick={addEducation}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              + Add Education
            </button>
          </div>

          {data.education.map((edu, index) => (
            <div key={index} className="space-y-2 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Degree (e.g., MBA in Business Administration)"
              />
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Institution Name"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={edu.year}
                  onChange={(e) => updateEducation(index, 'year', e.target.value)}
                  className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Year (e.g., 2018-2020)"
                />
                <button
                  onClick={() => removeEducation(index)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ========== WORK EXPERIENCE SECTION ========== */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-700">💼 Work Experience</h3>
            <button
              onClick={addExperience}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              + Add Experience
            </button>
          </div>

          {data.experience.map((exp, index) => (
            <div key={index} className="space-y-2 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
              <input
                type="text"
                value={exp.position}
                onChange={(e) => updateExperience(index, 'position', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Position (e.g., Senior Manager)"
              />
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Company Name"
              />
              <input
                type="text"
                value={exp.duration}
                onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Duration (e.g., Jan 2020 - Present)"
              />
              <textarea
                value={exp.description}
                onChange={(e) => updateExperience(index, 'description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Key responsibilities and achievements..."
              />
              <button
                onClick={() => removeExperience(index)}
                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
              >
                Remove Experience
              </button>
            </div>
          ))}
        </div>

        {/* ========== ACHIEVEMENTS SECTION ========== */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 border-b-2 border-gray-200 pb-2">
            🏆 Key Achievements
          </h3>
          <textarea
            name="achievements"
            value={data.achievements}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder="List your key achievements, awards, certifications, or notable accomplishments..."
          />
        </div>

        {/* ========== DOWNLOAD BUTTON ========== */}
        <button
          onClick={() => alert('Please contact us to purchase this premium template for Rs 600 and unlock PDF download.')}
          className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-4 rounded-xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105"
        >
          🔒 Pay Rs 600 to Download PDF
        </button>
      </div>
    </div>
  );
}
