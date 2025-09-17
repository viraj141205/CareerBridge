import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import { HiOutlineSearch, HiOutlineLocationMarker, HiOutlineBriefcase, HiOutlineCurrencyDollar } from "react-icons/hi";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isAuthorized) {
      navigateTo("/login");
      return;
    }

    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:4000/api/v1/job/getall", {
          withCredentials: true,
        });
        setJobs(response.data.jobs || []);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [isAuthorized, navigateTo]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(jobs.map(job => job.category).filter(Boolean))];

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>All Available Jobs</h1>
          <p>Discover opportunities that match your skills and career goals</p>
        </div>

        <div className="search-section">
          <div className="search-form">
            <div className="search-input">
              <HiOutlineSearch />
              <input
                type="text"
                className="form-input"
                placeholder="Search jobs, companies, or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <HiOutlineBriefcase style={{ fontSize: '4rem', opacity: 0.5 }} />
            <h3>No jobs found</h3>
            <p>Try adjusting your search criteria or check back later for new opportunities.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {filteredJobs.map((job) => (
              <div className="job-card" key={job._id}>
                <div className="job-title">{job.title}</div>
                <div className="job-company">
                  <HiOutlineBriefcase />
                  {job.company || "Company Name"}
                </div>
                <div className="job-location">
                  <HiOutlineLocationMarker />
                  {job.location || "Location"}
                </div>
                <div className="job-tags">
                  {job.category && <span className="job-tag">{job.category}</span>}
                  {job.type && <span className="job-tag">{job.type}</span>}
                </div>
                {job.salary && (
                  <div className="job-salary">
                    <HiOutlineCurrencyDollar />
                    {job.salary}
                  </div>
                )}
                <Link to={`/job/${job._id}`} className="btn btn-primary w-full mt-3">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
