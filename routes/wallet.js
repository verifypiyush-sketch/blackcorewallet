const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { authMiddleware } = require('../middleware/auth');

// Protected Routes - All wallet operations require authentication
router.get('/balance', authMiddleware, walletController.getBalance);
router.get('/details', authMiddleware, walletController.getWalletDetails);

router.post('/add-fund', authMiddleware, walletController.addFund);
router.post('/withdraw', authMiddleware, walletController.initiateWithdrawal);
router.post('/transfer', authMiddleware, walletController.transferFunds);
router.post('/recharge', authMiddleware, walletController.recharge);

router.get('/lifafa/status', authMiddleware, walletController.getLifafaStatus);
router.post('/lifafa/claim', authMiddleware, walletController.claimLifafa);

module.exports = router;