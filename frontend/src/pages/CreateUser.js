import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useUsers } from '../context/UserContext';
import UserForm from '../components/users/UserForm';

const CreateUser = () => {
  const navigate = useNavigate();
  const { createUser, loading } = useUsers();

  const handleSubmit = async (userData) => {
    try {
      const newUser = await createUser(userData);
      navigate(`/users/${newUser._id}`);
    } catch (error) {
      console.error('Failed to create user:', error);
      // Error is handled by context and displayed via toast
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="create-user-page">
      <div className="container">
        <div className="page-header">
          <button onClick={handleBack} className="back-btn">
            <FiArrowLeft />
            Back
          </button>
          
          <div className="page-title-section">
            <h1 className="page-title">Add New User</h1>
            <p className="page-subtitle">Create a new user profile with complete information</p>
          </div>
        </div>

        <UserForm
          onSubmit={handleSubmit}
          loading={loading}
          submitText="Create User"
        />
      </div>
    </div>
  );
};

export default CreateUser;
