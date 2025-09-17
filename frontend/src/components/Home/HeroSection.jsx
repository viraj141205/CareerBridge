import React from "react";
import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus, FaSearch, FaArrowRight, FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const stats = [
    {
      id: 1,
      title: "23,441",
      subtitle: "Live Jobs",
      icon: <FaSuitcase />,
      color: "#10B981",
    },
    {
      id: 2,
      title: "9,122",
      subtitle: "Companies",
      icon: <FaBuilding />,
      color: "#3B82F6",
    },
    {
      id: 3,
      title: "99,200",
      subtitle: "Job Seekers",
      icon: <FaUsers />,
      color: "#F59E0B",
    },
    {
      id: 4,
      title: "76,980",
      subtitle: "Employers",
      icon: <FaUserPlus />,
      color: "#8B5CF6",
    },
  ];

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <FaPlay />
              <span>Join 50,000+ professionals</span>
            </div>
            
            <h1 className="hero-title">
              Find Your Dream Job
              <span className="gradient-text"> Today</span>
            </h1>
            
            <p className="hero-description">
              Discover thousands of job opportunities with all the information you need. 
              It's your future. Come find it. Manage all your job applications from start to finish.
            </p>
            
            <div className="hero-buttons">
              <Link to="/job/getall" className="btn btn-primary btn-lg hero-btn-primary">
                <FaSearch />
                Find Jobs
              </Link>
              <Link to="/job/post" className="btn btn-outline btn-lg hero-btn-secondary">
                Post a Job
                <FaArrowRight />
              </Link>
            </div>
            
            <div className="hero-features">
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>Free to use</span>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>No hidden fees</span>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <span>Instant results</span>
              </div>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="hero-image-container">
              <img src="/heroS.jpg" alt="Career Opportunities" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.id}>
                <div className="stat-icon" style={{ backgroundColor: `${stat.color}15` }}>
                  <div style={{ color: stat.color }}>
                    {stat.icon}
                  </div>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number">{stat.title}</h3>
                  <p className="stat-label">{stat.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
