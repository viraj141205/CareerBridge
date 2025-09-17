import React, { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Context } from "../../main";
import { HiOutlineBriefcase, HiOutlineLocationMarker, HiOutlineCalendar, HiOutlineCurrencyDollar, HiOutlineClock, HiOutlineUser } from "react-icons/hi";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState({});
  const [loading, setLoading] = useState(true);
  const navigateTo = useNavigate();

  const { isAuthorized, user } = useContext(Context);

  useEffect(() => {
    if (!isAuthorized) {
      navigateTo("/login");
      return;
    }

    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:4000/api/v1/job/${id}`, {
          withCredentials: true,
        });
        setJob(response.data.job);
      } catch (error) {
        console.error("Error fetching job:", error);
        navigateTo("/notfound");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, isAuthorized, navigateTo]);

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

  if (!job._id) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <HiOutlineBriefcase style={{ fontSize: '4rem', opacity: 0.5 }} />
            <h3>Job not found</h3>
            <p>The job you're looking for doesn't exist or has been removed.</p>
            <Link to="/job/getall" className="btn btn-primary">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="job-details">
          <div className="job-details-header">
            <h1 className="job-details-title">{job.title}</h1>
            <div className="job-details-meta">
              <div className="job-meta-item">
                <HiOutlineBriefcase />
                <span>{job.company || "Company Name"}</span>
              </div>
              <div className="job-meta-item">
                <HiOutlineLocationMarker />
                <span>{job.location || job.city || job.country || "Location"}</span>
              </div>
              <div className="job-meta-item">
                <HiOutlineCalendar />
                <span>Posted {new Date(job.jobPostedOn).toLocaleDateString()}</span>
              </div>
              {job.type && (
                <div className="job-meta-item">
                  <HiOutlineClock />
                  <span>{job.type}</span>
                </div>
              )}
            </div>
          </div>

          <div className="job-details-content">
            {job.category && (
              <div className="job-details-section">
                <h3>Category</h3>
                <p>{job.category}</p>
              </div>
            )}

            {job.description && (
              <div className="job-details-section">
                <h3>Job Description</h3>
                <p>{job.description}</p>
              </div>
            )}

            <div className="job-details-section">
              <h3>Salary</h3>
              <div className="job-meta-item">
                <HiOutlineCurrencyDollar />
                <span>
                  {job.fixedSalary ? (
                    `${job.fixedSalary}`
                  ) : (
                    `${job.salaryFrom} - ${job.salaryTo}`
                  )}
                </span>
              </div>
            </div>

            {job.requirements && (
              <div className="job-details-section">
                <h3>Requirements</h3>
                <p>{job.requirements}</p>
              </div>
            )}
          </div>

          <div className="job-details-actions">
            {user && user.role === "Job Seeker" ? (
              <Link to={`/application/${job._id}`} className="btn btn-primary btn-lg">
                <HiOutlineUser />
                Apply Now
              </Link>
            ) : user && user.role === "Employer" ? (
              <div className="d-flex gap-2">
                <Link to={`/job/${job._id}/edit`} className="btn btn-secondary">
                  Edit Job
                </Link>
                <Link to="/job/me" className="btn btn-outline">
                  Back to My Jobs
                </Link>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-lg">
                Login to Apply
              </Link>
            )}
            
            <Link to="/job/getall" className="btn btn-outline">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
