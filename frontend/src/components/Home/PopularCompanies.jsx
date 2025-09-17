import React from "react";
import { FaMicrosoft, FaApple, FaGoogle, FaAmazon } from "react-icons/fa";
import { SiTesla, SiNetflix } from "react-icons/si";
import { Link } from "react-router-dom";

const PopularCompanies = () => {
  const companies = [
    {
      id: 1,
      title: "Microsoft",
      location: "Redmond, Washington",
      openPositions: 10,
      icon: <FaMicrosoft />,
    },
    {
      id: 2,
      title: "Tesla",
      location: "Austin, Texas",
      openPositions: 5,
      icon: <SiTesla />,
    },
    {
      id: 3,
      title: "Apple",
      location: "Cupertino, California",
      openPositions: 20,
      icon: <FaApple />,
    },
    {
      id: 4,
      title: "Google",
      location: "Mountain View, California",
      openPositions: 15,
      icon: <FaGoogle />,
    },
    {
      id: 5,
      title: "Amazon",
      location: "Seattle, Washington",
      openPositions: 25,
      icon: <FaAmazon />,
    },
    {
      id: 6,
      title: "Netflix",
      location: "Los Gatos, California",
      openPositions: 8,
      icon: <SiNetflix />,
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Top Companies</h2>
          <p>Work with leading companies and grow your career</p>
        </div>
        
        <div className="grid grid-3">
          {companies.map((company) => (
            <div className="card job-card" key={company.id}>
              <div className="d-flex align-center gap-3 mb-3">
                <div style={{ 
                  fontSize: '2.5rem', 
                  color: 'var(--primary-color)',
                  background: 'var(--bg-tertiary)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)'
                }}>
                  {company.icon}
                </div>
                <div>
                  <h4 className="mb-1">{company.title}</h4>
                  <p className="text-secondary">{company.location}</p>
                </div>
              </div>
              <div className="d-flex justify-between align-center">
                <span className="badge badge-info">{company.openPositions} Open Positions</span>
                <Link to="/job/getall" className="btn btn-outline btn-sm">
                  View Jobs
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCompanies;
