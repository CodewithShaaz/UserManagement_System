import React, { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import { toast } from 'react-toastify';
import userService from '../services/userService';

// Initial state
const initialState = {
  users: [],
  currentUser: null,
  stats: {
    totalUsers: 0,
    totalCompanies: 0,
    totalCities: 0,
    topCompanies: []
  },
  loading: false,
  loadingStats: false,
  error: null,
  pagination: {
    page: 1,
    pages: 1,
    total: 0,
    limit: 10
  },
  filters: {
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  }
};

// Action types
const actionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_LOADING_STATS: 'SET_LOADING_STATS',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_USERS: 'SET_USERS',
  SET_CURRENT_USER: 'SET_CURRENT_USER',
  ADD_USER: 'ADD_USER',
  UPDATE_USER: 'UPDATE_USER',
  DELETE_USER: 'DELETE_USER',
  SET_STATS: 'SET_STATS',
  SET_PAGINATION: 'SET_PAGINATION',
  SET_FILTERS: 'SET_FILTERS',
  CLEAR_CURRENT_USER: 'CLEAR_CURRENT_USER'
};

// Reducer
const userReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };
    
    case actionTypes.SET_LOADING_STATS:
      return {
        ...state,
        loadingStats: action.payload
      };
    
    case actionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    
    case actionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    case actionTypes.SET_USERS:
      return {
        ...state,
        users: action.payload,
        loading: false,
        error: null
      };
    
    case actionTypes.SET_CURRENT_USER:
      return {
        ...state,
        currentUser: action.payload,
        loading: false,
        error: null
      };
    
    case actionTypes.ADD_USER:
      return {
        ...state,
        users: [...state.users, action.payload],
        loading: false,
        error: null
      };
    
    case actionTypes.UPDATE_USER:
      return {
        ...state,
        users: state.users.map(user => 
          user._id === action.payload._id ? action.payload : user
        ),
        currentUser: state.currentUser?._id === action.payload._id ? action.payload : state.currentUser,
        loading: false,
        error: null
      };
    
    case actionTypes.DELETE_USER:
      return {
        ...state,
        users: state.users.filter(user => user._id !== action.payload),
        currentUser: state.currentUser?._id === action.payload ? null : state.currentUser,
        loading: false,
        error: null
      };
    
    case actionTypes.SET_STATS:
      return {
        ...state,
        stats: action.payload,
        loading: false,
        error: null
      };
    
    case actionTypes.SET_PAGINATION:
      return {
        ...state,
        pagination: {
          ...state.pagination,
          ...action.payload
        }
      };
    
    case actionTypes.SET_FILTERS:
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload
        }
      };
    
    case actionTypes.CLEAR_CURRENT_USER:
      return {
        ...state,
        currentUser: null
      };
    
    default:
      return state;
  }
};

// Create context
const UserContext = createContext();

// Provider component
export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);
  
  // Helper function to handle errors
  const handleError = (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    dispatch({ type: actionTypes.SET_ERROR, payload: message });
    toast.error(message);
  };

  // Simple loading setter without delays
  const setLoading = (isLoading) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: isLoading });
  };

  // Actions using useCallback to prevent infinite re-renders
  const getUsers = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      
      const queryParams = {
        ...state.filters,
        ...filters,
        page: state.pagination.page,
        limit: state.pagination.limit
      };
      
      const response = await userService.getAllUsers(queryParams);
      
      dispatch({ type: actionTypes.SET_USERS, payload: response.data.data });
      dispatch({ 
        type: actionTypes.SET_PAGINATION, 
        payload: {
          page: response.data.page,
          pages: response.data.pages,
          total: response.data.total
        }
      });
      
      setLoading(false);
    } catch (error) {
      setLoading(false);
      handleError(error);
    }
  }, [state.filters, state.pagination.page, state.pagination.limit]);

  const getStats = useCallback(async () => {
    try {
      dispatch({ type: actionTypes.SET_LOADING_STATS, payload: true });
      const response = await userService.getUserStats();
      dispatch({ type: actionTypes.SET_STATS, payload: response.data.data });
      dispatch({ type: actionTypes.SET_LOADING_STATS, payload: false });
    } catch (error) {
      dispatch({ type: actionTypes.SET_LOADING_STATS, payload: false });
      handleError(error);
    }
  }, []);

  const actions = useMemo(() => ({
    // Get all users with filters and pagination
    getUsers,
    
    // Get stats
    getStats,

    // Get user by ID
    getUserById: async (id) => {
      try {
        setLoading(true);
        const response = await userService.getUserById(id);
        dispatch({ type: actionTypes.SET_CURRENT_USER, payload: response.data.data });
        setLoading(false);
      } catch (error) {
        setLoading(false);
        handleError(error);
      }
    },

    // Create new user
    createUser: async (userData) => {
      try {
        setLoading(true);
        const response = await userService.createUser(userData);
        dispatch({ type: actionTypes.ADD_USER, payload: response.data.data });
        setLoading(false);
        toast.success('User created successfully!');
        return response.data.data;
      } catch (error) {
        setLoading(false);
        handleError(error);
        throw error;
      }
    },

    // Update user
    updateUser: async (id, userData) => {
      try {
        setLoading(true);
        const response = await userService.updateUser(id, userData);
        dispatch({ type: actionTypes.UPDATE_USER, payload: response.data.data });
        setLoading(false);
        toast.success('User updated successfully!');
        return response.data.data;
      } catch (error) {
        setLoading(false);
        handleError(error);
        throw error;
      }
    },

    // Delete user
    deleteUser: async (id) => {
      try {
        setLoading(true);
        await userService.deleteUser(id);
        dispatch({ type: actionTypes.DELETE_USER, payload: id });
        setLoading(false);
        toast.success('User deleted successfully!');
      } catch (error) {
        setLoading(false);
        handleError(error);
        throw error;
      }
    },

    // Update filters
    updateFilters: (filters) => {
      dispatch({ type: actionTypes.SET_FILTERS, payload: filters });
    },

    // Update pagination
    updatePagination: (pagination) => {
      dispatch({ type: actionTypes.SET_PAGINATION, payload: pagination });
    },

    // Clear current user
    clearCurrentUser: () => {
      dispatch({ type: actionTypes.CLEAR_CURRENT_USER });
    },

    // Clear error
    clearError: () => {
      dispatch({ type: actionTypes.CLEAR_ERROR });
    }
  }), [getUsers, getStats]);

  // Load initial data
  useEffect(() => {
    // Call getUsers first, then getStats to prevent race condition
    const loadData = async () => {
      await getUsers();
      getStats();
    };
    loadData();
  }, [getUsers, getStats]);

  const value = {
    ...state,
    ...actions
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use the UserContext
export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};

export default UserContext;
