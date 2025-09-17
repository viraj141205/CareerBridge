import React from 'react';
import { FaShieldAlt, FaUsers, FaRocket, FaHeart } from 'react-icons/fa';

const AboutUs = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>About CareerBridge</h1>
          <p>Connecting talent with opportunity since 2025</p>
        </div>

        <div className="about-content">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              At CareerBridge, we believe that everyone deserves to find their dream job. 
              Our mission is to bridge the gap between talented professionals and amazing opportunities, 
              creating meaningful connections that drive career growth and business success.
            </p>
          </div>

          <div className="about-section">
            <h2>What We Do</h2>
            <p>
              We provide a comprehensive job portal that connects job seekers with employers. 
              Our platform offers advanced search capabilities, application tracking, and 
              professional networking tools to make the job search process seamless and efficient.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Job Postings</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5,000+</div>
              <div className="stat-label">Companies</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <FaShieldAlt className="value-icon" />
                <h3>Trust & Security</h3>
                <p>We prioritize the security and privacy of our users' data.</p>
              </div>
              <div className="value-card">
                <FaUsers className="value-icon" />
                <h3>Community</h3>
                <p>Building a supportive community of professionals and employers.</p>
              </div>
              <div className="value-card">
                <FaRocket className="value-icon" />
                <h3>Innovation</h3>
                <p>Continuously improving our platform with cutting-edge technology.</p>
              </div>
              <div className="value-card">
                <FaHeart className="value-icon" />
                <h3>Empathy</h3>
                <p>Understanding the challenges of job seekers and employers alike.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
