import React, { useState, useContext, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { Context } from '../../main';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaTrash, FaEdit, FaDownload, FaEye, FaSave, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import './ResumeBuilder.css';

const ResumeBuilder = () => {
  const { user, isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();
  
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      website: ''
    },
    summary: '',
    experience: [
      {
        id: 1,
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }
    ],
    education: [
      {
        id: 1,
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: ''
      }
    ],
    skills: [],
    projects: [
      {
        id: 1,
        title: '',
        description: '',
        technologies: '',
        link: ''
      }
    ],
    certifications: []
  });

  const [activeSection, setActiveSection] = useState('personal');
  const [editing, setEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newCertification, setNewCertification] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [template, setTemplate] = useState('classic'); // 'classic' | 'modern'
  const [accentColor, setAccentColor] = useState({ r: 37, g: 99, b: 235 });

  // Wait for auth; don't force-redirect on refresh
  if (!isAuthorized) {
    return null;
  }
  if (user && user.role !== "Job Seeker") {
    return null;
  }

  const handleInputChange = (section, field, value, index = null) => {
    setResumeData(prev => {
      // If updating an item inside an array section (experience, education, projects)
      if (index !== null) {
        const newArray = Array.isArray(prev[section]) ? [...prev[section]] : [];
        newArray[index] = { ...newArray[index], [field]: value };
        return { ...prev, [section]: newArray };
      }

      // Handle primitive sections like 'summary'
      if (typeof prev[section] !== 'object' || prev[section] === null || field === '') {
        return { ...prev, [section]: value };
      }

      // Handle object sections like 'personalInfo'
      return {
        ...prev,
        [section]: { ...prev[section], [field]: value }
      };
    });
  };

  // Auto-load saved resume on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('resumeData');
      if (saved) {
        setResumeData(JSON.parse(saved));
      }
    } catch {}
  }, []);

  // Auto-save on any change
  useEffect(() => {
    try {
      localStorage.setItem('resumeData', JSON.stringify(resumeData));
    } catch {}
  }, [resumeData]);

  const addExperience = () => {
    const newExperience = {
      id: Date.now(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExperience]
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    const newEducation = {
      id: Date.now(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }));
  };

  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: '',
      description: '',
      technologies: '',
      link: ''
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
  };

  const removeProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(project => project.id !== id)
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const addCertification = () => {
    if (newCertification.trim()) {
      setResumeData(prev => ({
        ...prev,
        certifications: [...prev.certifications, newCertification.trim()]
      }));
      setNewCertification('');
    }
  };

  const removeCertification = (certToRemove) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert !== certToRemove)
    }));
  };

  const saveResume = () => {
    // Save to localStorage for now, can be extended to save to backend
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
    toast.success('Resume saved successfully!');
  };

  const loadResume = () => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      setResumeData(JSON.parse(saved));
      toast.success('Resume loaded successfully!');
    }
  };

  const viewResume = () => {
    setShowPreview(true);
  };

  const closePreview = () => {
    setShowPreview(false);
  };

  const downloadResume = async () => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 18;
      const contentWidth = pageWidth - (2 * margin);
      let yPosition = 26;

      // Font sizes
      const titleFontSize = 22;
      const headingFontSize = 13.5;
      const normalFontSize = 11;
      const smallFontSize = 9.5;

      // Helpers
      const addWrappedText = (text, fontSize, y, maxWidth = contentWidth, lineHeight = 5.2) => {
        if (!text) return y;
        const lines = doc.splitTextToSize(text, maxWidth);
        doc.setFontSize(fontSize);
        doc.text(lines, margin, y);
        return y + (lines.length * lineHeight);
      };

      const addBulletedText = (textOrArray, fontSize, y, maxWidth = contentWidth, bullet = '•') => {
        const items = Array.isArray(textOrArray)
          ? textOrArray
          : String(textOrArray || '')
              .split(/\n|\r|\u2022|\-|\•/)
              .map(s => s.trim())
              .filter(Boolean);
        let currentY = y;
        items.forEach(item => {
          const bulletWidth = doc.getTextWidth(`${bullet} `);
          const lines = doc.splitTextToSize(item, maxWidth - bulletWidth);
          doc.setFontSize(fontSize);
          doc.text(`${bullet} `, margin, currentY);
          doc.text(lines, margin + bulletWidth, currentY);
          currentY += Math.max(5.2, lines.length * 5.2);
        });
        return currentY;
      };

      const addSectionHeading = (text, y) => {
        const { r, g, b } = accentColor;
        const isModern = template === 'modern';
        const dividerColor = isModern ? { r, g, b } : { r: 200, g: 200, b: 200 };
        const headingColor = isModern ? { r, g, b } : { r: 40, g: 40, b: 40 };
        doc.setDrawColor(dividerColor.r, dividerColor.g, dividerColor.b);
        doc.setLineWidth(isModern ? 0.8 : 0.4);
        doc.setFontSize(headingFontSize);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(headingColor.r, headingColor.g, headingColor.b);
        doc.text(text.toUpperCase(), margin, y);
        y += isModern ? 4 : 3.5;
        doc.line(margin, y, margin + contentWidth, y);
        doc.setFontSize(normalFontSize);
        doc.setFont(undefined, 'normal');
        doc.setTextColor(0, 0, 0);
        return y + (isModern ? 7 : 6.5);
      };

      const addNewPageIfNeeded = (neededY) => {
        if (neededY > pageHeight - 20) {
          doc.addPage();
          return 26;
        }
        return neededY;
      };

      // Title
      doc.setFontSize(titleFontSize);
      doc.setFont(undefined, 'bold');
      const { r: accR, g: accG, b: accB } = accentColor;
      const titleColor = template === 'modern' ? { r: accR, g: accG, b: accB } : { r: 20, g: 20, b: 20 };
      doc.setTextColor(titleColor.r, titleColor.g, titleColor.b);
      const title = resumeData.personalInfo.fullName || 'Professional Resume';
      doc.text(title, margin, yPosition);
      yPosition += 8;

      // Contact line
      doc.setFontSize(smallFontSize);
      doc.setTextColor(90, 90, 90);
      const contacts = [
        resumeData.personalInfo.email,
        resumeData.personalInfo.phone,
        resumeData.personalInfo.linkedin,
        resumeData.personalInfo.website,
        resumeData.personalInfo.address
      ].filter(Boolean).join('  |  ');
      if (contacts) {
        yPosition = addWrappedText(contacts, smallFontSize, yPosition);
      }
      doc.setTextColor(0, 0, 0);
      yPosition += 4;

      // Personal Information
      // Skip explicit personal info section to keep ATS-friendly compact header

      // Professional Summary
      if (resumeData.summary) {
        yPosition = addSectionHeading('Professional Summary', yPosition);
        yPosition = addWrappedText(resumeData.summary, normalFontSize, yPosition);
        yPosition += 4;
      }

      // Work Experience
      if (resumeData.experience.length > 0 && resumeData.experience[0].company) {
        yPosition = addSectionHeading('Work Experience', yPosition);
        
        resumeData.experience.forEach((exp, index) => {
          if (exp.company && exp.position) {
            yPosition = addNewPageIfNeeded(yPosition);

            doc.setFontSize(normalFontSize);
            doc.setFont(undefined, 'bold');
            doc.text(`${exp.position}`, margin, yPosition);
            yPosition += 6;
            
            doc.setFont(undefined, 'normal');
            doc.setFontSize(smallFontSize);
            doc.setTextColor(100, 100, 100);
            const dateRange = exp.current ? 
              `${exp.startDate} - Present` : 
              `${exp.startDate} - ${exp.endDate}`;
            doc.text(`${exp.company} | ${dateRange}`, margin, yPosition);
            yPosition += 6;
            
            doc.setTextColor(0, 0, 0);
            if (exp.description) {
              yPosition = addBulletedText(exp.description, smallFontSize, yPosition);
            }
            yPosition += 4;
          }
        });
        yPosition += 2;
      }

      // Education
      if (resumeData.education.length > 0 && resumeData.education[0].institution) {
        yPosition = addNewPageIfNeeded(yPosition);
        
        yPosition = addSectionHeading('Education', yPosition);
        
        resumeData.education.forEach((edu) => {
          if (edu.institution && edu.degree) {
            doc.setFontSize(normalFontSize);
            doc.setFont(undefined, 'bold');
            doc.text(`${edu.degree} in ${edu.field}`, margin, yPosition);
            yPosition += 6;
            
            doc.setFont(undefined, 'normal');
            doc.setFontSize(smallFontSize);
            doc.setTextColor(100, 100, 100);
            doc.text(`${edu.institution} | ${edu.startDate} - ${edu.endDate}`, margin, yPosition);
            yPosition += 6;
            
            if (edu.gpa) {
              doc.setTextColor(0, 0, 0);
              doc.text(`GPA: ${edu.gpa}`, margin, yPosition);
              yPosition += 6;
            }
            yPosition += 2;
          }
        });
      }

      // Skills
      if (resumeData.skills.length > 0) {
        yPosition = addNewPageIfNeeded(yPosition);
        
        yPosition = addSectionHeading('Skills', yPosition);
        yPosition = addBulletedText(resumeData.skills, normalFontSize, yPosition, contentWidth, '•');
        yPosition += 2;
      }

      // Projects
      if (resumeData.projects.length > 0 && resumeData.projects[0].title) {
        yPosition = addNewPageIfNeeded(yPosition);
        
        yPosition = addSectionHeading('Projects', yPosition);
        
        resumeData.projects.forEach((project) => {
          if (project.title) {
            doc.setFontSize(normalFontSize);
            doc.setFont(undefined, 'bold');
            doc.text(project.title, margin, yPosition);
            yPosition += 6;
            
            if (project.technologies) {
              doc.setFont(undefined, 'normal');
              doc.setFontSize(smallFontSize);
              doc.setTextColor(100, 100, 100);
              doc.text(`Technologies: ${project.technologies}`, margin, yPosition);
              yPosition += 6;
            }
            
            doc.setTextColor(0, 0, 0);
            if (project.description) {
              yPosition = addBulletedText(project.description, smallFontSize, yPosition);
            }
            yPosition += 4;
          }
        });
      }

      // Certifications
      if (resumeData.certifications.length > 0) {
        yPosition = addNewPageIfNeeded(yPosition);
        
        yPosition = addSectionHeading('Certifications', yPosition);
        yPosition = addBulletedText(resumeData.certifications, normalFontSize, yPosition);
      }

      // Footer
      doc.setFontSize(smallFontSize);
      doc.setTextColor(100, 100, 100);
      doc.text('Generated by CareerBridge Resume Builder', margin, doc.internal.pageSize.height - 14);

      // Download the PDF
      const fileName = `${resumeData.personalInfo.fullName || 'Resume'}.pdf`;
      doc.save(fileName);
      
      toast.success('Resume downloaded as PDF successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
      
      // Fallback to text download
      downloadAsText();
    }
  };

  // Fallback text download function
  const downloadAsText = () => {
    let resumeText = `RESUME\n\n`;
    resumeText += `PERSONAL INFORMATION\n`;
    resumeText += `Name: ${resumeData.personalInfo.fullName}\n`;
    resumeText += `Email: ${resumeData.personalInfo.email}\n`;
    resumeText += `Phone: ${resumeData.personalInfo.phone}\n`;
    resumeText += `Address: ${resumeData.personalInfo.address}\n\n`;
    
    resumeText += `SUMMARY\n${resumeData.summary}\n\n`;
    
    resumeText += `EXPERIENCE\n`;
    resumeData.experience.forEach(exp => {
      resumeText += `${exp.position} at ${exp.company}\n`;
      resumeText += `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}\n`;
      resumeText += `${exp.description}\n\n`;
    });
    
    resumeText += `EDUCATION\n`;
    resumeData.education.forEach(edu => {
      resumeText += `${edu.degree} in ${edu.field}\n`;
      resumeText += `${edu.institution}\n`;
      resumeText += `${edu.startDate} - ${edu.endDate}\n\n`;
    });
    
    resumeText += `SKILLS\n${resumeData.skills.join(', ')}\n\n`;
    
    resumeText += `PROJECTS\n`;
    resumeData.projects.forEach(project => {
      resumeText += `${project.title}\n`;
      resumeText += `${project.description}\n`;
      resumeText += `Technologies: ${project.technologies}\n\n`;
    });
    
    resumeText += `CERTIFICATIONS\n${resumeData.certifications.join(', ')}\n`;
    
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.personalInfo.fullName || 'Resume'}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'summary', label: 'Summary', icon: '📝' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certifications', label: 'Certifications', icon: '🏆' }
  ];

  // Resume Preview Component
  const ResumePreview = () => (
    <div className="resume-preview-overlay">
      <div className="resume-preview-modal">
        <div className="preview-header">
          <h2>Resume Preview</h2>
          <button className="close-btn" onClick={closePreview}>
            <FaTimes />
          </button>
        </div>
        <div className="resume-preview-content">
          <div className="resume-preview">
            {/* Header */}
            <div className="preview-header-section">
              <h1 className="preview-name">
                {resumeData.personalInfo.fullName || 'Your Name'}
              </h1>
              <div className="preview-contact">
                {resumeData.personalInfo.email && (
                  <span className="contact-item">📧 {resumeData.personalInfo.email}</span>
                )}
                {resumeData.personalInfo.phone && (
                  <span className="contact-item">📱 {resumeData.personalInfo.phone}</span>
                )}
                {resumeData.personalInfo.address && (
                  <span className="contact-item">📍 {resumeData.personalInfo.address}</span>
                )}
                {resumeData.personalInfo.linkedin && (
                  <span className="contact-item">💼 {resumeData.personalInfo.linkedin}</span>
                )}
                {resumeData.personalInfo.website && (
                  <span className="contact-item">🌐 {resumeData.personalInfo.website}</span>
                )}
              </div>
            </div>

            {/* Summary */}
            {resumeData.summary && (
              <div className="preview-section">
                <h2 className="preview-section-title">Professional Summary</h2>
                <p className="preview-summary">{resumeData.summary}</p>
              </div>
            )}

            {/* Experience */}
            {resumeData.experience.length > 0 && resumeData.experience[0].company && (
              <div className="preview-section">
                <h2 className="preview-section-title">Work Experience</h2>
                {resumeData.experience.map((exp, index) => (
                  exp.company && exp.position && (
                    <div key={exp.id} className="preview-experience-item">
                      <div className="experience-header">
                        <h3 className="experience-title">{exp.position}</h3>
                        <span className="experience-company">{exp.company}</span>
                      </div>
                      <div className="experience-dates">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </div>
                      {exp.description && (
                        <p className="experience-description">{exp.description}</p>
                      )}
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Education */}
            {resumeData.education.length > 0 && resumeData.education[0].institution && (
              <div className="preview-section">
                <h2 className="preview-section-title">Education</h2>
                {resumeData.education.map((edu) => (
                  edu.institution && edu.degree && (
                    <div key={edu.id} className="preview-education-item">
                      <div className="education-header">
                        <h3 className="education-title">{edu.degree} in {edu.field}</h3>
                        <span className="education-institution">{edu.institution}</span>
                      </div>
                      <div className="education-dates">
                        {edu.startDate} - {edu.endDate}
                        {edu.gpa && <span className="education-gpa"> | GPA: {edu.gpa}</span>}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Skills */}
            {resumeData.skills.length > 0 && (
              <div className="preview-section">
                <h2 className="preview-section-title">Skills</h2>
                <div className="preview-skills">
                  {resumeData.skills.map((skill, index) => (
                    <span key={index} className="skill-tag-preview">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {resumeData.projects.length > 0 && resumeData.projects[0].title && (
              <div className="preview-section">
                <h2 className="preview-section-title">Projects</h2>
                {resumeData.projects.map((project) => (
                  project.title && (
                    <div key={project.id} className="preview-project-item">
                      <h3 className="project-title">{project.title}</h3>
                      {project.technologies && (
                        <div className="project-technologies">
                          <strong>Technologies:</strong> {project.technologies}
                        </div>
                      )}
                      {project.description && (
                        <p className="project-description">{project.description}</p>
                      )}
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Certifications */}
            {resumeData.certifications.length > 0 && (
              <div className="preview-section">
                <h2 className="preview-section-title">Certifications</h2>
                <div className="preview-certifications">
                  {resumeData.certifications.map((cert, index) => (
                    <span key={index} className="certification-tag-preview">{cert}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="preview-actions">
          <button className="btn btn-primary" onClick={downloadResume}>
            <FaDownload /> Download PDF
          </button>
          <button className="btn btn-outline" onClick={closePreview}>
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="resume-builder">
      <div className="container">
        <div className="resume-header">
          <h1>Resume Builder</h1>
          <p>Create a professional resume to showcase your skills and experience</p>
        </div>

        <div className="resume-controls">
          <button className="btn btn-primary" onClick={saveResume}>
            <FaSave /> Save Resume
          </button>
          <button className="btn btn-secondary" onClick={viewResume}>
            <FaEye /> View Resume
          </button>
          <button className="btn btn-outline" onClick={downloadResume}>
            <FaDownload /> Download PDF
          </button>
          <div className="template-controls">
            <label>Template</label>
            <select value={template} onChange={(e) => setTemplate(e.target.value)}>
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
            </select>
            <label>Accent</label>
            <select
              value={`${accentColor.r},${accentColor.g},${accentColor.b}`}
              onChange={(e) => {
                const [r, g, b] = e.target.value.split(',').map(v => parseInt(v, 10));
                setAccentColor({ r, g, b });
              }}
            >
              <option value="37,99,235">Blue</option>
              <option value="16,185,129">Teal</option>
              <option value="234,88,12">Orange</option>
              <option value="79,70,229">Indigo</option>
              <option value="220,38,38">Red</option>
              <option value="0,0,0">Black</option>
            </select>
          </div>
        </div>

        <div className="resume-content">
          <div className="sidebar">
            {sections.map(section => (
              <button
                key={section.id}
                className={`sidebar-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <span className="section-icon">{section.icon}</span>
                {section.label}
              </button>
            ))}
          </div>

          <div className="main-content">
            {activeSection === 'personal' && (
              <div className="section-content">
                <h2>Personal Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.fullName}
                      onChange={(e) => handleInputChange('personalInfo', 'fullName', e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={resumeData.personalInfo.email}
                      onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={resumeData.personalInfo.phone}
                      onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label>Address</label>
                    <input
                      type="text"
                      value={resumeData.personalInfo.address}
                      onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
                      placeholder="Enter your address"
                    />
                  </div>
                  <div className="form-group">
                    <label>LinkedIn</label>
                    <input
                      type="url"
                      value={resumeData.personalInfo.linkedin}
                      onChange={(e) => handleInputChange('personalInfo', 'linkedin', e.target.value)}
                      placeholder="Enter your LinkedIn profile URL"
                    />
                  </div>
                  <div className="form-group">
                    <label>Website</label>
                    <input
                      type="url"
                      value={resumeData.personalInfo.website}
                      onChange={(e) => handleInputChange('personalInfo', 'website', e.target.value)}
                      placeholder="Enter your website URL"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'summary' && (
              <div className="section-content">
                <h2>Professional Summary</h2>
                <div className="form-group">
                  <label>Summary</label>
                  <textarea
                    value={resumeData.summary}
                    onChange={(e) => handleInputChange('summary', '', e.target.value)}
                    placeholder="Write a compelling professional summary..."
                    rows={6}
                  />
                </div>
              </div>
            )}

            {activeSection === 'experience' && (
              <div className="section-content">
                <div className="section-header">
                  <h2>Work Experience</h2>
                  <button className="btn btn-primary" onClick={addExperience}>
                    <FaPlus /> Add Experience
                  </button>
                </div>
                {resumeData.experience.map((exp, index) => (
                  <div key={exp.id} className="experience-item">
                    <div className="item-header">
                      <h3>Experience #{index + 1}</h3>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => removeExperience(exp.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => handleInputChange('experience', 'company', e.target.value, index)}
                          placeholder="Company name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Position</label>
                        <input
                          type="text"
                          value={exp.position}
                          onChange={(e) => handleInputChange('experience', 'position', e.target.value, index)}
                          placeholder="Job title"
                        />
                      </div>
                      <div className="form-group">
                        <label>Start Date</label>
                        <input
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => handleInputChange('experience', 'startDate', e.target.value, index)}
                        />
                      </div>
                      <div className="form-group">
                        <label>End Date</label>
                        <input
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => handleInputChange('experience', 'endDate', e.target.value, index)}
                          disabled={exp.current}
                        />
                      </div>
                      <div className="form-group checkbox-group">
                        <label>
                          <input
                            type="checkbox"
                            checked={exp.current}
                            onChange={(e) => handleInputChange('experience', 'current', e.target.checked, index)}
                          />
                          Currently working here
                        </label>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        value={exp.description}
                        onChange={(e) => handleInputChange('experience', 'description', e.target.value, index)}
                        placeholder="Describe your responsibilities and achievements..."
                        rows={4}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'education' && (
              <div className="section-content">
                <div className="section-header">
                  <h2>Education</h2>
                  <button className="btn btn-primary" onClick={addEducation}>
                    <FaPlus /> Add Education
                  </button>
                </div>
                {resumeData.education.map((edu, index) => (
                  <div key={edu.id} className="education-item">
                    <div className="item-header">
                      <h3>Education #{index + 1}</h3>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => removeEducation(edu.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => handleInputChange('education', 'institution', e.target.value, index)}
                          placeholder="School/University name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => handleInputChange('education', 'degree', e.target.value, index)}
                          placeholder="e.g., Bachelor's, Master's"
                        />
                      </div>
                      <div className="form-group">
                        <label>Field of Study</label>
                        <input
                          type="text"
                          value={edu.field}
                          onChange={(e) => handleInputChange('education', 'field', e.target.value, index)}
                          placeholder="e.g., Computer Science"
                        />
                      </div>
                      <div className="form-group">
                        <label>Start Date</label>
                        <input
                          type="month"
                          value={edu.startDate}
                          onChange={(e) => handleInputChange('education', 'startDate', e.target.value, index)}
                        />
                      </div>
                      <div className="form-group">
                        <label>End Date</label>
                        <input
                          type="month"
                          value={edu.endDate}
                          onChange={(e) => handleInputChange('education', 'endDate', e.target.value, index)}
                        />
                      </div>
                      <div className="form-group">
                        <label>GPA</label>
                        <input
                          type="text"
                          value={edu.gpa}
                          onChange={(e) => handleInputChange('education', 'gpa', e.target.value, index)}
                          placeholder="e.g., 3.8/4.0"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'skills' && (
              <div className="section-content">
                <h2>Skills</h2>
                <div className="skills-input">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Enter a skill"
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  />
                  <button className="btn btn-secondary" onClick={addSkill}>
                    <FaPlus /> Add Skill
                  </button>
                </div>
                <div className="skills-list">
                  {resumeData.skills.map((skill, index) => (
                    <div key={index} className="skill-tag">
                      {skill}
                      <button onClick={() => removeSkill(skill)}>
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'projects' && (
              <div className="section-content">
                <div className="section-header">
                  <h2>Projects</h2>
                  <button className="btn btn-primary" onClick={addProject}>
                    <FaPlus /> Add Project
                  </button>
                </div>
                {resumeData.projects.map((project, index) => (
                  <div key={project.id} className="project-item">
                    <div className="item-header">
                      <h3>Project #{index + 1}</h3>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => removeProject(project.id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Project Title</label>
                        <input
                          type="text"
                          value={project.title}
                          onChange={(e) => handleInputChange('projects', 'title', e.target.value, index)}
                          placeholder="Project name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Technologies Used</label>
                        <input
                          type="text"
                          value={project.technologies}
                          onChange={(e) => handleInputChange('projects', 'technologies', e.target.value, index)}
                          placeholder="e.g., React, Node.js, MongoDB"
                        />
                      </div>
                      <div className="form-group">
                        <label>Project Link</label>
                        <input
                          type="url"
                          value={project.link}
                          onChange={(e) => handleInputChange('projects', 'link', e.target.value, index)}
                          placeholder="GitHub or live demo URL"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        value={project.description}
                        onChange={(e) => handleInputChange('projects', 'description', e.target.value, index)}
                        placeholder="Describe your project..."
                        rows={4}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeSection === 'certifications' && (
              <div className="section-content">
                <h2>Certifications</h2>
                <div className="certifications-input">
                  <input
                    type="text"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    placeholder="Enter certification name"
                    onKeyPress={(e) => e.key === 'Enter' && addCertification()}
                  />
                  <button className="btn btn-secondary" onClick={addCertification}>
                    <FaPlus /> Add Certification
                  </button>
                </div>
                <div className="certifications-list">
                  {resumeData.certifications.map((cert, index) => (
                    <div key={index} className="certification-tag">
                      {cert}
                      <button onClick={() => removeCertification(cert)}>
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      {showPreview && <ResumePreview />}
    </div>
  );
};

export default ResumeBuilder;
