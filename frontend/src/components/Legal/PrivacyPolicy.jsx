import React from 'react';
import { FaShieldAlt, FaEye, FaLock, FaUserCheck } from 'react-icons/fa';

const PrivacyPolicy = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>Privacy Policy</h1>
          <p>How we protect and handle your personal information</p>
        </div>

        <div className="privacy-content">
          <div className="privacy-section">
            <div className="privacy-icon">
              <FaShieldAlt />
            </div>
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, 
              post a job, apply for a position, or contact us. This may include:
            </p>
            <ul>
              <li>Name, email address, and phone number</li>
              <li>Resume, cover letter, and other application materials</li>
              <li>Job preferences and career information</li>
              <li>Company information for employers</li>
              <li>Communication preferences</li>
            </ul>
          </div>

          <div className="privacy-section">
            <div className="privacy-icon">
              <FaEye />
            </div>
            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect to provide, maintain, and improve our services:
            </p>
            <ul>
              <li>Connect job seekers with relevant opportunities</li>
              <li>Help employers find qualified candidates</li>
              <li>Send you important updates about your account</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Improve our platform and develop new features</li>
            </ul>
          </div>

          <div className="privacy-section">
            <div className="privacy-icon">
              <FaLock />
            </div>
            <h2>How We Protect Your Information</h2>
            <p>
              We implement appropriate security measures to protect your personal information:
            </p>
            <ul>
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication measures</li>
              <li>Secure data centers and infrastructure</li>
              <li>Employee training on data protection</li>
            </ul>
          </div>

          <div className="privacy-section">
            <div className="privacy-icon">
              <FaUserCheck />
            </div>
            <h2>Your Rights and Choices</h2>
            <p>
              You have certain rights regarding your personal information:
            </p>
            <ul>
              <li>Access and review your personal information</li>
              <li>Update or correct inaccurate information</li>
              <li>Delete your account and associated data</li>
              <li>Opt out of marketing communications</li>
              <li>Control your privacy settings</li>
            </ul>
          </div>

          <div className="privacy-section">
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, 
              please contact us at:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> privacy@careerconnect.com</p>
              <p><strong>Address:</strong> 123 Career Street, Tech City, TC 12345</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            </div>
          </div>

          <div className="privacy-footer">
            <p><strong>Last updated:</strong> January 2024</p>
            <p>
              This Privacy Policy may be updated from time to time. We will notify you of any 
              material changes by posting the new Privacy Policy on this page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
