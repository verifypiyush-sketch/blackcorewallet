const express = require('express');
const router = express.Router();
const referralController = require('../controllers/referralController');
const { authMiddleware } = require('../middleware/auth');

// Protected Routes
router.get('/code', authMiddleware, referralController.getReferralCode);
router.get('/link', authMiddleware, referralController.getReferralLink);
router.post('/regenerate', authMiddleware, referralController.regenerateCode);

router.get('/earnings', authMiddleware, referralController.getReferralEarnings);
router.get('/referrals', authMiddleware, referralController.getReferralList);
router.get('/leaderboard', authMiddleware, referralController.getLeaderboard);

// Public Route - Track referral
router.post('/track/:referralCode', referralController.trackReferral);

module.exports = router;