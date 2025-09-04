import React from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiEdit, FiTrash2, FiMail, FiPhone, FiBriefcase, FiMapPin } from 'react-icons/fi';

const UserTable = ({ users, onDeleteUser, loading }) => {
  // Only show loading spinner if we have no users and are loading
  if (loading && (!users || users.length === 0)) {
    return (
      <div className="table-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <div className="loading-text">Loading users...</div>
        </div>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No users found</h3>
          <p>Get started by adding your first user.</p>
          <Link to="/users/create" className="btn btn-primary">
            Add First User
          </Link>
        </div>
      </div>
    );
  }

  const handleDeleteClick = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDeleteUser(user._id);
    }
  };

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Contact</th>
            <th>Company</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">
                    <FiMail className="icon" />
                    {user.email}
                  </div>
                </div>
              </td>
              <td>
                <div className="contact-info">
                  <div className="phone">
                    <FiPhone className="icon" />
                    {user.phone}
                  </div>
                </div>
              </td>
              <td>
                <div className="company-info">
                  <FiBriefcase className="icon" />
                  {user.company}
                </div>
              </td>
              <td>
                <div className="location-info">
                  <FiMapPin className="icon" />
                  {user.address.city}, {user.address.zipcode}
                </div>
              </td>
              <td>
                <div className="actions">
                  <Link
                    to={`/users/${user._id}`}
                    className="action-btn view-btn"
                    title="View User"
                  >
                    <FiEye />
                  </Link>
                  <Link
                    to={`/users/${user._id}/edit`}
                    className="action-btn edit-btn"
                    title="Edit User"
                  >
                    <FiEdit />
                  </Link>
                  <button
                    onClick={() => handleDeleteClick(user)}
                    className="action-btn delete-btn"
                    title="Delete User"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default UserTable;
