import React from "react";
import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <FaUserPlus />,
      title: "Create Account",
      description: "Sign up as a job seeker or employer to get started with your career journey."
    },
    {
      id: 2,
      icon: <MdFindInPage />,
      title: "Find Jobs or Post Jobs",
      description: "Browse thousands of opportunities or create job postings to find the perfect match."
    },
    {
      id: 3,
      icon: <IoMdSend />,
      title: "Apply or Recruit",
      description: "Submit applications for your dream job or hire the best candidates for your team."
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>How CareerBridge Works</h2>
          <p>Get started in just three simple steps</p>
        </div>
        
        <div className="grid grid-3">
          {steps.map((step, index) => (
            <div className="card text-center" key={step.id}>
              <div className="mb-4">
                <div className="d-flex justify-center align-center" style={{ 
                  fontSize: '3rem', 
                  color: 'var(--primary-color)',
                  width: '80px',
                  height: '80px',
                  margin: '0 auto',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {step.icon}
                </div>
                <div className="mt-2" style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: 'var(--primary-color)',
                  background: 'var(--bg-tertiary)',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  marginTop: '1rem'
                }}>
                  {index + 1}
                </div>
              </div>
              <h3 className="mb-2">{step.title}</h3>
              <p className="text-secondary">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
