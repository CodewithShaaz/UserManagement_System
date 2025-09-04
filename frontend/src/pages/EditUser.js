import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { useUsers } from '../context/UserContext';
import UserForm from '../components/users/UserForm';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    currentUser, 
    getUserById, 
    updateUser, 
    loading, 
    error, 
    clearError 
  } = useUsers();

  useEffect(() => {
    if (id) {
      getUserById(id);
    }
  }, [id, getUserById]);

  const handleSubmit = async (userData) => {
    try {
      const updatedUser = await updateUser(id, userData);
      navigate(`/users/${updatedUser._id}`);
    } catch (error) {
      console.error('Failed to update user:', error);
      // Error is handled by context and displayed via toast
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleRetry = () => {
    clearError();
    getUserById(id);
  };

  if (loading && !currentUser) {
    return <Loading message="Loading user details..." />;
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <ErrorMessage message="User not found" />
      </div>
    );
  }

  return (
    <div className="edit-user-page">
      <div className="container">
        <div className="page-header">
          <button onClick={handleBack} className="back-btn">
            <FiArrowLeft />
            Back
          </button>
          
          <div className="page-title-section">
            <h1 className="page-title">Edit User</h1>
            <p className="page-subtitle">
              Update information for <strong>{currentUser.name}</strong>
            </p>
          </div>
        </div>

        <UserForm
          user={currentUser}
          onSubmit={handleSubmit}
          loading={loading}
          submitText="Update User"
        />
      </div>
    </div>
  );
};

export default EditUser;
