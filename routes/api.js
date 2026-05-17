const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { authMiddleware } = require('../middleware/auth');

// Protected Routes - API Token Management
router.get('/token', authMiddleware, apiController.getToken);
router.post('/token/regenerate', authMiddleware, apiController.regenerateToken);
router.post('/token/toggle', authMiddleware, apiController.toggleTokenStatus);

router.get('/documentation', apiController.getDocumentation);
router.get('/status', authMiddleware, apiController.getTokenStatus);

// Public API Endpoints (Token-based)
router.get('/public/balance', apiController.getBalanceByToken);
router.get('/public/info', apiController.getUserInfoByToken);
router.get('/public/transactions', apiController.getTransactionsByToken);

module.exports = router;