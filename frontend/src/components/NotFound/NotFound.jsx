import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineHome, HiOutlineExclamation } from 'react-icons/hi';

const NotFound = () => {
  return (
    <div className="page">
      <div className="container">
        <div className="empty-state">
          <HiOutlineExclamation style={{ fontSize: '6rem', color: 'var(--warning-color)' }} />
          <h1>404 - Page Not Found</h1>
          <p>The page you're looking for doesn't exist or has been moved.</p>
          <div className="d-flex gap-3 mt-4">
            <Link to="/" className="btn btn-primary btn-lg">
              <HiOutlineHome />
              Go Home
            </Link>
            <Link to="/job/getall" className="btn btn-outline btn-lg">
              Browse Jobs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
