const { generateRandomAmount, isCooldownActive, getRemainingCooldown } = require('../utils/helpers');
const { generateTransactionID, generateLifafaID } = require('../utils/tokenGenerator');
const { validateAmount } = require('../middleware/validation');

let users = [];
let transactions = [];
let lifafas = [];

const walletController = {
  // Get Balance
  getBalance: async (req, res) => {
    try {
      const user = users.find(u => u.id === req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      return res.status(200).json({
        success: true,
        balance: user.walletBalance,
        currency: 'INR'
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get Wallet Details
  getWalletDetails: async (req, res) => {
    try {
      const user = users.find(u => u.id === req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      return res.status(200).json({
        success: true,
        wallet: {
          balance: user.walletBalance,
          lifafaCount: user.lifafaCount,
          totalTransactions: user.totalTransactions,
          referralEarnings: user.referralEarnings,
          apiToken: user.apiToken,
          referralCode: user.referralCode
        }
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Add Fund (Mock payment gateway)
  addFund: async (req, res) => {
    try {
      const { amount, paymentMethod } = req.body;
      const user = users.find(u => u.id === req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      if (!validateAmount(amount, 10, 100000)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid amount. Minimum: ₹10, Maximum: ₹1,00,000'
        });
      }

      const validMethods = ['upi', 'paytm', 'phonepe', 'googlepay', 'recharge_code'];
      if (!validMethods.includes(paymentMethod)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid payment method'
        });
      }

      // Mock: Process payment (In real app, integrate with payment gateway)
      user.walletBalance += parseFloat(amount);
      user.totalTransactions += 1;

      const transaction = {
        id: generateTransactionID(),
        userId: user.id,
        type: 'credit',
        desc: `Add Fund via ${paymentMethod}`,
        amount: parseFloat(amount),
        date: new Date(),
        status: 'success',
        paymentMethod
      };

      transactions.push(transaction);

      return res.status(200).json({
        success: true,
        message: 'Fund added successfully',
        newBalance: user.walletBalance,
        transaction
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Initiate Withdrawal
  initiateWithdrawal: async (req, res) => {
    try {
      const { amount, upiAddress, paymentMethod } = req.body;
      const user = users.find(u => u.id === req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const MIN_WITHDRAWAL = 10;
      const MAX_WITHDRAWAL = 10000;

      if (!validateAmount(amount, MIN_WITHDRAWAL, MAX_WITHDRAWAL)) {
        return res.status(400).json({
          success: false,
          message: `Invalid amount. Minimum: ₹${MIN_WITHDRAWAL}, Maximum: ₹${MAX_WITHDRAWAL}`
        });
      }

      if (user.walletBalance < amount) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient balance'
        });
      }

      user.walletBalance -= parseFloat(amount);

      const transaction = {
        id: generateTransactionID(),
        userId: user.id,
        type: 'debit',
        desc: `Withdrawal to ${paymentMethod}`,
        amount: parseFloat(amount),
        date: new Date(),
        status: 'pending',
        paymentMethod,
        upiAddress
      };

      transactions.push(transaction);

      return res.status(200).json({
        success: true,
        message: 'Withdrawal initiated successfully',
        newBalance: user.walletBalance,
        transaction
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Transfer Funds
  transferFunds: async (req, res) => {
    try {
      const { recipientPhone, amount } = req.body;
      const sender = users.find(u => u.id === req.user.id);
      const recipient = users.find(u => u.phoneNumber === recipientPhone);

      if (!sender || !recipient) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      if (sender.id === recipient.id) {
        return res.status(400).json({
          success: false,
          message: 'Cannot transfer to yourself'
        });
      }

      if (!validateAmount(amount, 1, 10000)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid amount'
        });
      }

      if (sender.walletBalance < amount) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient balance'
        });
      }

      sender.walletBalance -= parseFloat(amount);
      recipient.walletBalance += parseFloat(amount);

      const senderTx = {
        id: generateTransactionID(),
        userId: sender.id,
        type: 'debit',
        desc: `Transfer to ${recipient.fullName}`,
        amount: parseFloat(amount),
        date: new Date(),
        status: 'success'
      };

      const recipientTx = {
        id: generateTransactionID(),
        userId: recipient.id,
        type: 'credit',
        desc: `Transfer from ${sender.fullName}`,
        amount: parseFloat(amount),
        date: new Date(),
        status: 'success'
      };

      transactions.push(senderTx, recipientTx);

      return res.status(200).json({
        success: true,
        message: 'Transfer successful',
        newBalance: sender.walletBalance
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Recharge
  recharge: async (req, res) => {
    try {
      const { rechargeCode } = req.body;
      const user = users.find(u => u.id === req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      // Mock: Validate recharge code
      const rechargeAmount = 50; // Example
      user.walletBalance += rechargeAmount;

      const transaction = {
        id: generateTransactionID(),
        userId: user.id,
        type: 'credit',
        desc: 'Recharge',
        amount: rechargeAmount,
        date: new Date(),
        status: 'success'
      };

      transactions.push(transaction);

      return res.status(200).json({
        success: true,
        message: 'Recharge successful',
        newBalance: user.walletBalance
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Get Lifafa Status
  getLifafaStatus: async (req, res) => {
    try {
      const user = users.find(u => u.id === req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      const userLifafa = lifafas.find(l => l.userId === user.id);
      const canClaim = !userLifafa || !isCooldownActive(userLifafa.lastClaimAt);
      const remainingTime = userLifafa && !canClaim ? getRemainingCooldown(userLifafa.lastClaimAt) : 0;

      return res.status(200).json({
        success: true,
        lifafa: {
          count: user.lifafaCount,
          canClaim,
          remainingMinutes: remainingTime
        }
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Claim Lifafa
  claimLifafa: async (req, res) => {
    try {
      const user = users.find(u => u.id === req.user.id);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }

      let userLifafa = lifafas.find(l => l.userId === user.id);
      
      if (userLifafa && isCooldownActive(userLifafa.lastClaimAt)) {
        const remainingTime = getRemainingCooldown(userLifafa.lastClaimAt);
        return res.status(400).json({
          success: false,
          message: `Lifafa already claimed. Try again in ${remainingTime} minutes`
        });
      }

      const rewardAmount = generateRandomAmount(1, 100);
      user.walletBalance += rewardAmount;
      user.lifafaCount += 1;

      if (!userLifafa) {
        userLifafa = {
          id: generateLifafaID(),
          userId: user.id,
          lastClaimAt: new Date(),
          totalClaimed: rewardAmount
        };
        lifafas.push(userLifafa);
      } else {
        userLifafa.lastClaimAt = new Date();
        userLifafa.totalClaimed += rewardAmount;
      }

      const transaction = {
        id: generateTransactionID(),
        userId: user.id,
        type: 'credit',
        desc: 'Lifafa Reward',
        amount: rewardAmount,
        date: new Date(),
        status: 'success'
      };

      transactions.push(transaction);

      return res.status(200).json({
        success: true,
        message: 'Lifafa claimed successfully',
        reward: rewardAmount,
        newBalance: user.walletBalance
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
};

module.exports = walletController;