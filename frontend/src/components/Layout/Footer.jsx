import React, { useContext } from 'react';
import { Context } from "../../main";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart, FaShieldAlt, FaUsers, FaRocket } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Footer() {
  const { isAuthorized } = useContext(Context);
  
  if (!isAuthorized) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <img src="/careerconnect-white.png" alt="CareerConnect" className="footer-logo" />
              <h3>CareerBridge</h3>
            </div>
            <p className="footer-description">
              Connecting talented professionals with amazing opportunities. Find your dream job or hire the perfect candidate for your team.
            </p>
            <div className="footer-features">
              <div className="footer-feature">
                <FaShieldAlt />
                <span>Secure & Reliable</span>
              </div>
              <div className="footer-feature">
                <FaUsers />
                <span>Trusted by 50K+ Users</span>
              </div>
              <div className="footer-feature">
                <FaRocket />
                <span>Fast & Efficient</span>
              </div>
            </div>
            <div className="footer-social">
              <Link to="https://github.com/viraj141205" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </Link>
              <Link to="https://leetcode.com/u/viraj23it051/" target="_blank" rel="noopener noreferrer" className="social-link">
                <SiLeetcode />
              </Link>
              <Link to="https://www.linkedin.com/in/viraj-lathiya-717ba9295/" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </Link>
              <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter />
              </Link>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>For Job Seekers</h3>
            <ul className="footer-links">
              <li><Link to="/job/getall">Browse All Jobs</Link></li>
              <li><Link to="/applications/me">My Applications</Link></li>
              <li><Link to="/help">Career Resources</Link></li>
              <li><Link to="/help">Resume Builder</Link></li>
              <li><Link to="/help">Interview Tips</Link></li>
              <li><Link to="/help">Salary Guide</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>For Employers</h3>
            <ul className="footer-links">
              <li><Link to="/job/post">Post a Job</Link></li>
              <li><Link to="/job/me">My Job Postings</Link></li>
              <li><Link to="/applications/me">View Applications</Link></li>
              <li><Link to="/help">Hiring Resources</Link></li>
              <li><Link to="/help">Recruitment Tools</Link></li>
              <li><Link to="/help">Pricing Plans</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Company</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about">Our Mission</Link></li>
              <li><Link to="/help">Careers</Link></li>
              <li><Link to="/help">Press & Media</Link></li>
              <li><Link to="/help">Partners</Link></li>
              <li><Link to="/help">Blog</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Support</h3>
            <ul className="footer-links">
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/help">Terms of Service</Link></li>
              <li><Link to="/help">Cookie Policy</Link></li>
              <li><Link to="/help">GDPR</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 CareerBridge. All rights reserved by Viraj.</p>
            <div className="footer-bottom-links">
              <Link to="/privacy">Privacy</Link>
              <Link to="/help">Terms</Link>
              <Link to="/help">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;