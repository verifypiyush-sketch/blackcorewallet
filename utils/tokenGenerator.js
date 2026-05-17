const { v4: uuidv4 } = require('uuid');

// Generate Unique API Token (BCW_XXXXXXXXXXXX)
const generateAPIToken = () => {
  const randomPart = uuidv4().replace(/-/g, '').substring(0, 16).toUpperCase();
  return `BCW_${randomPart}`;
};

// Generate Referral Code
const generateReferralCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'REF';
  for (let i = 0; i < 9; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// Generate Transaction ID
const generateTransactionID = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TX_${timestamp}${random}`;
};

// Generate Lifafa ID
const generateLifafaID = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `LF_${timestamp}${random}`;
};

module.exports = {
  generateAPIToken,
  generateReferralCode,
  generateTransactionID,
  generateLifafaID
};