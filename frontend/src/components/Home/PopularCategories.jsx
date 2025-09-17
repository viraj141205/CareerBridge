import React from "react";
import {
  MdOutlineDesignServices,
  MdOutlineWebhook,
  MdAccountBalance,
  MdOutlineAnimation,
} from "react-icons/md";
import { TbAppsFilled } from "react-icons/tb";
import { FaReact } from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";
import { IoGameController } from "react-icons/io5";
import { Link } from "react-router-dom";

const PopularCategories = () => {
  const categories = [
    {
      id: 1,
      title: "Graphics & Design",
      subtitle: "305 Open Positions",
      icon: <MdOutlineDesignServices />,
      color: "#8B5CF6",
    },
    {
      id: 2,
      title: "Mobile App Development",
      subtitle: "500 Open Positions",
      icon: <TbAppsFilled />,
      color: "#06B6D4",
    },
    {
      id: 3,
      title: "Frontend Web Development",
      subtitle: "200 Open Positions",
      icon: <MdOutlineWebhook />,
      color: "#3B82F6",
    },
    {
      id: 4,
      title: "MERN Stack Development",
      subtitle: "1000+ Open Positions",
      icon: <FaReact />,
      color: "#10B981",
    },
    {
      id: 5,
      title: "Account & Finance",
      subtitle: "150 Open Positions",
      icon: <MdAccountBalance />,
      color: "#F59E0B",
    },
    {
      id: 6,
      title: "Artificial Intelligence",
      subtitle: "867 Open Positions",
      icon: <GiArtificialIntelligence />,
      color: "#EF4444",
    },
    {
      id: 7,
      title: "Video Animation",
      subtitle: "50 Open Positions",
      icon: <MdOutlineAnimation />,
      color: "#EC4899",
    },
    {
      id: 8,
      title: "Game Development",
      subtitle: "80 Open Positions",
      icon: <IoGameController />,
      color: "#8B5CF6",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Popular Job Categories</h2>
          <p>Explore opportunities in your field of expertise</p>
        </div>
        
        <div className="categories-grid">
          {categories.map((category) => (
            <Link 
              to={`/job/getall?category=${category.title}`} 
              key={category.id} 
              className="category-card-link"
            >
              <div className="category-card">
                <div className="category-icon" style={{ backgroundColor: `${category.color}15` }}>
                  <div style={{ color: category.color }}>
                    {category.icon}
                  </div>
                </div>
                <div className="category-content">
                  <h3 className="category-title">{category.title}</h3>
                  <p className="category-subtitle">{category.subtitle}</p>
                </div>
                <div className="category-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
