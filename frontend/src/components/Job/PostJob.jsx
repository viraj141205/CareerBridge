import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Context } from "../../main";
import { HiOutlineBriefcase, HiOutlineDocumentText, HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineCalendar } from "react-icons/hi";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [salaryFrom, setSalaryFrom] = useState("");
  const [salaryTo, setSalaryTo] = useState("");
  const [fixedSalary, setFixedSalary] = useState("");
  const [salaryType, setSalaryType] = useState("default");
  const [isLoading, setIsLoading] = useState(false);

  const { isAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  useEffect(() => {
    if (!isAuthorized || (user && user.role !== "Employer")) {
      navigateTo("/");
    }
  }, [isAuthorized, user, navigateTo]);

  const handleJobPost = async (e) => {
    e.preventDefault();
    
    if (!title || !description || !category || !location) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const jobData = {
        title,
        description,
        category,
        country,
        city,
        location,
      };

      if (salaryType === "Fixed Salary" && fixedSalary) {
        jobData.fixedSalary = fixedSalary;
      } else if (salaryType === "Ranged Salary" && salaryFrom && salaryTo) {
        jobData.salaryFrom = salaryFrom;
        jobData.salaryTo = salaryTo;
      }

      const response = await axios.post(
        "http://localhost:4000/api/v1/job/post",
        jobData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
      toast.success(response.data.message);
      
      // Reset form
      setTitle("");
      setDescription("");
      setCategory("");
      setCountry("");
      setCity("");
      setLocation("");
      setSalaryFrom("");
      setSalaryTo("");
      setFixedSalary("");
      setSalaryType("default");
      
      navigateTo("/job/me");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post job");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthorized || (user && user.role !== "Employer")) {
    return null;
  }

  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <h1>Post a New Job</h1>
          <p>Create a job posting to find the perfect candidate for your team</p>
        </div>

        <div className="application-form">
          <form onSubmit={handleJobPost}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Senior React Developer"
                    required
                  />
                  <HiOutlineBriefcase className="input-icon" />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">Category *</label>
                <div className="form-input-wrapper">
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Graphics & Design">Graphics & Design</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Frontend Web Development">Frontend Web Development</option>
                    <option value="Backend Web Development">Backend Web Development</option>
                    <option value="Full Stack Development">Full Stack Development</option>
                    <option value="Data Science">Data Science</option>
                    <option value="DevOps">DevOps</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Content Writing">Content Writing</option>
                    <option value="Project Management">Project Management</option>
                    <option value="Sales">Sales</option>
                    <option value="Customer Support">Customer Support</option>
                    <option value="Other">Other</option>
                  </select>
                  <HiOutlineBriefcase className="input-icon" />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea
                className="form-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the role, responsibilities, and requirements..."
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Country</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g., United States"
                  />
                  <HiOutlineLocationMarker className="input-icon" />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">City</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., New York"
                  />
                  <HiOutlineLocationMarker className="input-icon" />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Location *</label>
              <div className="form-input-wrapper">
                <input
                  type="text"
                  className="form-input"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., New York, NY or Remote"
                  required
                />
                <HiOutlineLocationMarker className="input-icon" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Salary Type</label>
              <select
                className="form-select"
                value={salaryType}
                onChange={(e) => setSalaryType(e.target.value)}
              >
                <option value="default">Select Salary Type</option>
                <option value="Fixed Salary">Fixed Salary</option>
                <option value="Ranged Salary">Ranged Salary</option>
              </select>
            </div>

            {salaryType === "Fixed Salary" && (
              <div className="form-group">
                <label className="form-label">Fixed Salary</label>
                <div className="form-input-wrapper">
                  <input
                    type="text"
                    className="form-input"
                    value={fixedSalary}
                    onChange={(e) => setFixedSalary(e.target.value)}
                    placeholder="e.g., $80,000 per year"
                  />
                  <HiOutlineCurrencyDollar className="input-icon" />
                </div>
              </div>
            )}

            {salaryType === "Ranged Salary" && (
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Salary From</label>
                  <div className="form-input-wrapper">
                    <input
                      type="text"
                      className="form-input"
                      value={salaryFrom}
                      onChange={(e) => setSalaryFrom(e.target.value)}
                      placeholder="e.g., $60,000"
                    />
                    <HiOutlineCurrencyDollar className="input-icon" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Salary To</label>
                  <div className="form-input-wrapper">
                    <input
                      type="text"
                      className="form-input"
                      value={salaryTo}
                      onChange={(e) => setSalaryTo(e.target.value)}
                      placeholder="e.g., $100,000"
                    />
                    <HiOutlineCurrencyDollar className="input-icon" />
                  </div>
                </div>
              </div>
            )}

            <div className="d-flex gap-3 mt-4">
              <button 
                type="submit" 
                className="btn btn-primary btn-lg"
                disabled={isLoading}
              >
                {isLoading ? "Posting Job..." : "Post Job"}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary btn-lg"
                onClick={() => navigateTo("/job/me")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
