const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { adminMiddleware } = require('../middleware/auth');

// Admin Dashboard
router.get('/dashboard', adminMiddleware, adminController.getDashboard);

// User Management
router.get('/users', adminMiddleware, adminController.getAllUsers);
router.get('/users/:userId', adminMiddleware, adminController.getUserDetails);
router.post('/users/:userId/ban', adminMiddleware, adminController.banUser);
router.post('/users/:userId/unban', adminMiddleware, adminController.unbanUser);
router.put('/users/:userId/balance', adminMiddleware, adminController.editUserBalance);

// Transaction Management
router.get('/transactions', adminMiddleware, adminController.getAllTransactions);
router.post('/transactions/:txId/approve', adminMiddleware, adminController.approveTransaction);
router.post('/transactions/:txId/reject', adminMiddleware, adminController.rejectTransaction);

// Withdrawal Management
router.get('/withdrawals', adminMiddleware, adminController.getPendingWithdrawals);
router.post('/withdrawals/:withdrawalId/approve', adminMiddleware, adminController.approveWithdrawal);
router.post('/withdrawals/:withdrawalId/reject', adminMiddleware, adminController.rejectWithdrawal);

// System Settings
router.get('/settings', adminMiddleware, adminController.getSettings);
router.put('/settings', adminMiddleware, adminController.updateSettings);
router.post('/settings/gateway/toggle', adminMiddleware, adminController.toggleGateway);

// Announcements
router.post('/announcements', adminMiddleware, adminController.createAnnouncement);
router.get('/announcements', adminMiddleware, adminController.getAnnouncements);
router.delete('/announcements/:announcementId', adminMiddleware, adminController.deleteAnnouncement);

module.exports = router;