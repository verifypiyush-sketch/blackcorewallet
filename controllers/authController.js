const { hashPassword, comparePassword } = require('../utils/passwordHash');
const { generateToken, refreshToken } = require('../config/jwt');
const { generateAPIToken, generateReferralCode } = require('../utils/tokenGenerator');
const { validatePhone, validatePassword, validateName } = require('../middleware/validation');

// Mock Database (Replace with Firebase/MongoDB)
let users = [];

const authController = {
  // Register User
  register: async (req, res) => {
    try {
      const { fullName, phoneNumber, password, confirmPassword } = req.body;

      // Validation
      if (!fullName || !phoneNumber || !password) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required'
        });
      }

      if (!validateName(fullName)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid name format'
        });
      }

      if (!validatePhone(phoneNumber)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid phone number. Must be 10 digits starting with 6-9'
        });
      }

      if (!validatePassword(password)) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters'
        });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'Passwords do not match'
        });
      }

      // Check if user exists
      const userExists = users.find(u => u.phoneNumber === phoneNumber);
      if (userExists) {
        return res.status(409).json({
          success: false,
          message: 'User with this phone number already exists'
        });
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create user object
      const newUser = {
        id: `user_${Date.now()}`,
        fullName,
        phoneNumber,
        password: hashedPassword,
        walletBalance: 0,
        apiToken: generateAPIToken(),
        referralCode: generateReferralCode(),
        totalTransactions: 0,
        lifafaCount: 0,
        referralEarnings: 0,
        role: 'user',
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      users.push(newUser);

      // Generate JWT Token
      const token = generateToken({
        id: newUser.id,
        phoneNumber: newUser.phoneNumber,
        role: newUser.role
      });

      return res.status(201).json({
        success: true,
        message: 'Registration successful',
        user: {
          id: newUser.id,
          fullName: newUser.fullName,
          phoneNumber: newUser.phoneNumber,
          walletBalance: newUser.walletBalance
        },
        token
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Login User
  login: async (req, res) => {
    try {
      const { phoneNumber, password } = req.body;

      if (!phoneNumber || !password) {
        return res.status(400).json({
          success: false,
          message: 'Phone number and password are required'
        });
      }

      const user = users.find(u => u.phoneNumber === phoneNumber);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
      }

      if (user.status === 'banned') {
        return res.status(403).json({
          success: false,
          message: 'Your account has been banned'
        });
      }

      const token = generateToken({
        id: user.id,
        phoneNumber: user.phoneNumber,
        role: user.role
      });

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
          id: user.id,
          fullName: user.fullName,
          phoneNumber: user.phoneNumber,
          walletBalance: user.walletBalance,
          role: user.role
        },
        token
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get Profile
  getProfile: async (req, res) => {
    try {
      const user = users.find(u => u.id === req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const { password, ...userWithoutPassword } = user;
      return res.status(200).json({
        success: true,
        user: userWithoutPassword
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Update Profile
  updateProfile: async (req, res) => {
    try {
      const { fullName } = req.body;
      const user = users.find(u => u.id === req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      if (fullName && validateName(fullName)) {
        user.fullName = fullName;
      }

      user.updatedAt = new Date();

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        user
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Change Password
  changePassword: async (req, res) => {
    try {
      const { oldPassword, newPassword, confirmPassword } = req.body;
      const user = users.find(u => u.id === req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const isPasswordValid = await comparePassword(oldPassword, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Old password is incorrect'
        });
      }

      if (!validatePassword(newPassword)) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters'
        });
      }

      if (newPassword !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'Passwords do not match'
        });
      }

      user.password = await hashPassword(newPassword);
      user.updatedAt = new Date();

      return res.status(200).json({
        success: true,
        message: 'Password changed successfully'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Logout
  logout: async (req, res) => {
    try {
      return res.status(200).json({
        success: true,
        message: 'Logout successful'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Refresh Token
  refreshToken: async (req, res) => {
    try {
      const { token } = req.body;
      if (!token) {
        return res.status(400).json({
          success: false,
          message: 'Token is required'
        });
      }

      const newToken = refreshToken(token);
      return res.status(200).json({
        success: true,
        message: 'Token refreshed',
        token: newToken
      });
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = authController;