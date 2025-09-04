import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiUsers, FiBriefcase, FiMapPin } from 'react-icons/fi';
import { useUsers } from '../context/UserContext';
import UserTable from '../components/users/UserTable';
import SearchAndFilter from '../components/users/SearchAndFilter';
import Pagination from '../components/common/Pagination';
import ErrorMessage from '../components/common/ErrorMessage';

const Dashboard = () => {
  const {
    users,
    stats,
    loading,
    error,
    pagination,
    filters,
    getUsers,
    deleteUser,
    updateFilters,
    updatePagination,
    clearError
  } = useUsers();

  const [localFilters, setLocalFilters] = useState(filters);

  // Debounce search with shorter delay
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      updateFilters(localFilters);
    }, 300); // Reduced from 800ms to 300ms

    return () => clearTimeout(timeoutId);
  }, [localFilters, updateFilters]);

  const handleSearchChange = (search) => {
    setLocalFilters(prev => ({ ...prev, search }));
  };

  const handleSortChange = (sortBy, sortOrder) => {
    const newFilters = { ...localFilters, sortBy, sortOrder };
    setLocalFilters(newFilters);
    // Apply sort immediately without additional debounce
    updateFilters(newFilters);
  };

  const handleFilterReset = () => {
    const resetFilters = {
      search: '',
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setLocalFilters(resetFilters);
    updateFilters(resetFilters);
  };

  const handlePageChange = (page) => {
    updatePagination({ page });
  };

  const handleDeleteUser = async (userId) => {
    try {
      await deleteUser(userId);
      // Refresh the list after deletion
      getUsers();
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const handleRetry = () => {
    clearError();
    getUsers();
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="page-header">
          <div className="page-title-section">
            <h1 className="page-title">User Management Dashboard</h1>
            <p className="page-subtitle">Manage and organize your user database</p>
          </div>
          
          <Link to="/users/create" className="btn btn-primary">
            <FiPlus />
            Add New User
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon users-icon">
              <FiUsers />
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.totalUsers}</div>
              <div className="stat-label">Total Users</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon companies-icon">
              <FiBriefcase />
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.totalCompanies}</div>
              <div className="stat-label">Companies</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon cities-icon">
              <FiMapPin />
            </div>
            <div className="stat-content">
              <div className="stat-number">{stats.totalCities}</div>
              <div className="stat-label">Cities</div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <ErrorMessage message={error} onRetry={handleRetry} />
        )}

        {/* Search and Filter */}
        <SearchAndFilter
          searchTerm={localFilters.search}
          onSearchChange={handleSearchChange}
          sortBy={localFilters.sortBy}
          sortOrder={localFilters.sortOrder}
          onSortChange={handleSortChange}
          onFilterReset={handleFilterReset}
        />

        {/* Users Table */}
        <div className="table-section">
          <div className="table-header">
            <h2 className="table-title">All Users</h2>
            <div className="table-meta">
              {pagination.total > 0 && (
                <span className="results-count">
                  {pagination.total} user{pagination.total !== 1 ? 's' : ''} found
                </span>
              )}
            </div>
          </div>

          <UserTable
            users={users}
            onDeleteUser={handleDeleteUser}
            loading={loading}
          />

          {/* Pagination */}
          {!loading && users.length > 0 && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.pages}
              totalItems={pagination.total}
              itemsPerPage={pagination.limit}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
