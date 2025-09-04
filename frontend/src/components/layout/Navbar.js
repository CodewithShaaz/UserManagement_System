import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiUsers, FiPlus, FiHome } from 'react-icons/fi';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <FiUsers className="navbar-brand-icon" />
            <span>User Management</span>
          </Link>
          
          <div className="navbar-nav">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') || isActive('/users') ? 'active' : ''}`}
            >
              <FiHome className="nav-icon" />
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/users/create" 
              className={`nav-link ${isActive('/users/create') ? 'active' : ''}`}
            >
              <FiPlus className="nav-icon" />
              <span>Add User</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
