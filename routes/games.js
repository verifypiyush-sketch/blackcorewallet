const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const { authMiddleware } = require('../middleware/auth');

// Protected Routes - Game Operations
router.post('/head-tail/play', authMiddleware, gameController.playHeadTail);
router.post('/spin-wheel/play', authMiddleware, gameController.playSpinWheel);
router.post('/dice-roll/play', authMiddleware, gameController.playDiceRoll);
router.post('/number-prediction/play', authMiddleware, gameController.playNumberPrediction);

router.get('/history', authMiddleware, gameController.getGameHistory);
router.get('/stats', authMiddleware, gameController.getGameStats);

module.exports = router;