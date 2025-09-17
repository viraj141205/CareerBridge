import React, { useState } from 'react';
import { FaSearch, FaQuestionCircle, FaUserTie, FaBuilding, FaCog, FaShieldAlt } from 'react-icons/fa';

const HelpCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');

  const categories = [
    { id: 'general', name: 'General', icon: <FaQuestionCircle /> },
    { id: 'jobseeker', name: 'Job Seekers', icon: <FaUserTie /> },
    { id: 'employer', name: 'Employers', icon: <FaBuilding /> },
    { id: 'technical', name: 'Technical', icon: <FaCog /> },
    { id: 'security', name: 'Security', icon: <FaShieldAlt /> }
  ];

  const faqs = {
    general: [
      {
        question: "How do I create an account?",
        answer: "Click on the 'Register' button in the top navigation. Choose your role (Job Seeker or Employer), fill in your details, and you'll be ready to start using CareerConnect."
      },
      {
        question: "Is CareerConnect free to use?",
        answer: "Yes! CareerConnect is completely free for job seekers. Employers can post jobs and access basic features for free, with premium features available for a fee."
      },
      {
        question: "How do I reset my password?",
        answer: "If you've forgotten your password, click on the 'Forgot Password' link on the login page. You'll receive an email with instructions to reset your password."
      }
    ],
    jobseeker: [
      {
        question: "How do I apply for a job?",
        answer: "Browse available jobs, click on a job that interests you, and click the 'Apply Now' button. You'll need to fill out an application form and upload your resume."
      },
      {
        question: "How do I track my applications?",
        answer: "Go to 'My Applications' in your dashboard to see all your submitted applications and their current status."
      },
      {
        question: "Can I save jobs for later?",
        answer: "Yes! You can save jobs by clicking the bookmark icon on any job listing. View your saved jobs in your dashboard."
      }
    ],
    employer: [
      {
        question: "How do I post a job?",
        answer: "Log in as an employer, go to 'Post a Job' in your dashboard, fill out the job details form, and submit. Your job will be reviewed and published within 24 hours."
      },
      {
        question: "How do I view applications?",
        answer: "Go to 'View Applications' in your dashboard to see all applications for your job postings. You can filter and sort applications as needed."
      },
      {
        question: "Can I edit my job posting?",
        answer: "Yes! Go to 'My Jobs' in your dashboard, find the job you want to edit, and click the edit button. You can modify any details before republishing."
      }
    ],
    technical: [
      {
        question: "What browsers are supported?",
        answer: "CareerConnect works best on Chrome, Firefox, Safari, and Edge. We recommend using the latest version of your browser for the best experience."
      },
      {
        question: "The site is loading slowly. What should I do?",
        answer: "Try refreshing the page, clearing your browser cache, or using a different browser. If the problem persists, contact our support team."
      },
      {
        question: "I can't upload my resume. What's wrong?",
        answer: "Make sure your file is in PDF, DOC, or DOCX format and is under 5MB. If you're still having issues, try using a different browser."
      }
    ],
    security: [
      {
        question: "Is my personal information secure?",
        answer: "Yes! We use industry-standard encryption and security measures to protect your personal information. We never share your data with third parties without your consent."
      },
      {
        question: "How do you protect my resume?",
        answer: "Your resume is stored securely and only shared with employers when you apply for a job. You can control who sees your information through your privacy settings."
      },
      {
        question: "What should I do if I suspect fraud?",
        answer: "If you encounter suspicious activity, immediately report it to our support team. We take security seriously and will investigate all reports."
      }
    ]
  };

  const filteredFaqs = faqs[activeCategory] || [];

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>Help Center</h1>
          <p>Find answers to your questions and get the support you need</p>
        </div>

        <div className="help-content">
          <div className="help-search">
            <div className="search-input-wrapper">
              <FaSearch className="search-icon" />
              <input
                type="text"
                className="form-input"
                placeholder="Search for help articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="help-categories">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>

          <div className="faq-section">
            <h2>{categories.find(c => c.id === activeCategory)?.name} FAQs</h2>
            <div className="faq-list">
              {filteredFaqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <h3 className="faq-question">{faq.question}</h3>
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="help-contact">
            <h2>Still Need Help?</h2>
            <p>Can't find what you're looking for? Our support team is here to help.</p>
            <div className="help-contact-buttons">
              <a href="/contact" className="btn btn-primary">
                Contact Support
              </a>
              <a href="mailto:support@careerconnect.com" className="btn btn-outline">
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
