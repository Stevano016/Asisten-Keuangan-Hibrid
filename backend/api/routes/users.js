const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, updateUserProfile, getAllUsers, logout } = require('../../api/controllers/UserController');
const auth = require('../../middleware/auth');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', auth, getUserProfile);
router.put('/profile', auth, updateUserProfile);
router.get('/', auth, getAllUsers);

// Logout route (protected to ensure user is authenticated)
router.post('/logout', auth, logout);

module.exports = router;