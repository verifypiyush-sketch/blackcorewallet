// Format Currency (Indian Rupee)
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

// Format Date
const formatDate = (date) => {
  return new Date(date).toLocaleString('en-IN');
};

// Generate Random Amount (for Lifafa)
const generateRandomAmount = (min = 1, max = 100) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Check if Cooldown Active
const isCooldownActive = (lastClaimTime, cooldownHours = 24) => {
  if (!lastClaimTime) return false;
  const cooldownMs = cooldownHours * 60 * 60 * 1000;
  return (Date.now() - new Date(lastClaimTime).getTime()) < cooldownMs;
};

// Get Remaining Cooldown Time
const getRemainingCooldown = (lastClaimTime, cooldownHours = 24) => {
  const cooldownMs = cooldownHours * 60 * 60 * 1000;
  const elapsed = Date.now() - new Date(lastClaimTime).getTime();
  const remaining = Math.max(0, cooldownMs - elapsed);
  return Math.ceil(remaining / (60 * 1000)); // Return in minutes
};

module.exports = {
  formatCurrency,
  formatDate,
  generateRandomAmount,
  isCooldownActive,
  getRemainingCooldown
};