const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserStats
} = require('../controllers/userController');
const { validateUser, validateUserUpdate } = require('../middleware/validation');

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Public
router.get('/stats', getUserStats);

// @route   GET /api/users
// @desc    Get all users with pagination, search, and sorting
// @access  Public
router.get('/', getAllUsers);

// @route   GET /api/users/:id
// @desc    Get single user by ID
// @access  Public
router.get('/:id', getUserById);

// @route   POST /api/users
// @desc    Create new user
// @access  Public
router.post('/', validateUser, createUser);

// @route   PUT /api/users/:id
// @desc    Update user by ID
// @access  Public
router.put('/:id', validateUserUpdate, updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user by ID
// @access  Public
router.delete('/:id', deleteUser);

module.exports = router;
