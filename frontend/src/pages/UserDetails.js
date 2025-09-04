import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiEdit, 
  FiTrash2, 
  FiMail, 
  FiPhone, 
  FiBriefcase, 
  FiMapPin,
  FiGlobe,
  FiCalendar
} from 'react-icons/fi';
import { useUsers } from '../context/UserContext';
import Loading from '../components/common/Loading';
import ErrorMessage from '../components/common/ErrorMessage';
import Modal from '../components/common/Modal';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, getUserById, deleteUser, loading, error, clearError } = useUsers();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      getUserById(id);
    }
  }, [id, getUserById]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleEdit = () => {
    navigate(`/users/${id}/edit`);
  };

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await deleteUser(id);
      navigate('/');
    } catch (error) {
      console.error('Failed to delete user:', error);
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
  };

  const handleRetry = () => {
    clearError();
    getUserById(id);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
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
    <div className="user-details-page">
      <div className="container">
        <div className="page-header">
          <button onClick={handleBack} className="back-btn">
            <FiArrowLeft />
            Back
          </button>
          
          <div className="page-actions">
            <button onClick={handleEdit} className="btn btn-secondary">
              <FiEdit />
              Edit User
            </button>
            <button onClick={handleDeleteClick} className="btn btn-danger">
              <FiTrash2 />
              Delete User
            </button>
          </div>
        </div>

        <div className="user-profile">
          <div className="profile-header">
            <div className="user-avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-title">
              <h1 className="user-name">{currentUser.name}</h1>
              <p className="user-company">{currentUser.company}</p>
            </div>
          </div>

          <div className="profile-content">
            <div className="info-section">
              <h2 className="section-title">Contact Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon">
                    <FiMail />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Email</div>
                    <div className="info-value">
                      <a href={`mailto:${currentUser.email}`}>{currentUser.email}</a>
                    </div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiPhone />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Phone</div>
                    <div className="info-value">
                      <a href={`tel:${currentUser.phone}`}>{currentUser.phone}</a>
                    </div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiBriefcase />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Company</div>
                    <div className="info-value">{currentUser.company}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h2 className="section-title">Address Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon">
                    <FiMapPin />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Address</div>
                    <div className="info-value">
                      {currentUser.address.street}<br />
                      {currentUser.address.city}, {currentUser.address.zipcode}
                    </div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiGlobe />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Coordinates</div>
                    <div className="info-value">
                      Lat: {currentUser.address.geo.lat}<br />
                      Lng: {currentUser.address.geo.lng}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h2 className="section-title">Account Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon">
                    <FiCalendar />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Created</div>
                    <div className="info-value">{formatDate(currentUser.createdAt)}</div>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FiCalendar />
                  </div>
                  <div className="info-content">
                    <div className="info-label">Last Updated</div>
                    <div className="info-value">{formatDate(currentUser.updatedAt)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={showDeleteModal}
          onClose={handleDeleteCancel}
          title="Delete User"
        >
          <div className="delete-modal-content">
            <p>Are you sure you want to delete <strong>{currentUser.name}</strong>?</p>
            <p className="warning-text">This action cannot be undone.</p>
            
            <div className="modal-actions">
              <button 
                onClick={handleDeleteCancel} 
                className="btn btn-outline"
                disabled={deleting}
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteConfirm} 
                className="btn btn-danger"
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <div className="spinner"></div>
                    Deleting...
                  </>
                ) : (
                  'Delete User'
                )}
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default UserDetails;
