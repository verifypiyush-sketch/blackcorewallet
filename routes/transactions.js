const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { authMiddleware } = require('../middleware/auth');

// Protected Routes
router.get('/', authMiddleware, transactionController.getTransactions);
router.get('/:transactionId', authMiddleware, transactionController.getTransactionDetails);
router.get('/search/:query', authMiddleware, transactionController.searchTransactions);
router.post('/filter', authMiddleware, transactionController.filterTransactions);
router.get('/export/pdf', authMiddleware, transactionController.exportTransactionsPDF);
router.get('/export/csv', authMiddleware, transactionController.exportTransactionsCSV);

module.exports = router;