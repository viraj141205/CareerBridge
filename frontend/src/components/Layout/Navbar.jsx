import React, { useContext, useState } from "react";
import { Context } from "../../main";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { GiHamburgerMenu } from "react-icons/gi";
import { AiOutlineClose } from "react-icons/ai";
import { HiOutlineBriefcase, HiOutlineUser, HiOutlinePlus, HiOutlineViewList, HiOutlineLogout, HiOutlineDocumentText, HiOutlineCalendar } from "react-icons/hi";
 

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { isAuthorized, setIsAuthorized, user } = useContext(Context);
  const navigateTo = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/user/logout",
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      setIsAuthorized(false);
      navigateTo("/login");
    } catch (error) {
      toast.error(error.response.data.message);
      setIsAuthorized(true);
    }
  };

  

  if (!isAuthorized) {
    return null;
  }

  return (
    <nav className={`navbar ${user && user.role === "Employer" ? "navbar-employer" : ""}`}>
      <div className="container">
        <Link to="/" className="navbar-brand">
          <span>CareerBridge</span>
        </Link>
        
        <ul className={`navbar-nav ${show ? 'show' : ''}`}>
          <li>
            <Link to="/" className="nav-link" onClick={() => setShow(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/job/getall" className="nav-link" onClick={() => setShow(false)}>
              <HiOutlineBriefcase />
              All Jobs
            </Link>
          </li>
          <li>
            <Link to="/applications/me" className="nav-link" onClick={() => setShow(false)}>
              <HiOutlineUser />
              {user && user.role === "Employer" ? "Applications" : "My Applications"}
            </Link>
          </li>
          {user && user.role === "Employer" && (
            <>
              <li>
                <Link to="/job/post" className="nav-link" onClick={() => setShow(false)}>
                  <HiOutlinePlus />
                  Post Job
                </Link>
              </li>
              <li>
                <Link to="/job/me" className="nav-link" onClick={() => setShow(false)}>
                  <HiOutlineViewList />
                  My Jobs
                </Link>
              </li>
            </>
          )}
          {user && user.role === "Job Seeker" && (
            <li>
              <Link to="/resume-builder" className="nav-link" onClick={() => setShow(false)}>
                <HiOutlineDocumentText />
                Resume Builder
              </Link>
            </li>
          )}
          
          
          <li>
            <button onClick={handleLogout} className="btn btn-outline btn-sm">
              <HiOutlineLogout />
              Logout
            </button>
          </li>
        </ul>
        
        <button 
          className="navbar-toggle" 
          onClick={() => setShow(!show)}
          aria-label="Toggle navigation"
        >
          {show ? <AiOutlineClose /> : <GiHamburgerMenu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
