# 💀 BlackCoreWallet

A futuristic Indian wallet and earning platform with rewards, referrals, and API integration.

## 🌟 Features

- 💰 **Wallet Management** - Add funds, withdraw, transfer, and track balance
- 🎁 **Daily Lifafa** - Random rewards claim with cooldown timer
- 👥 **Referral System** - Earn ₹5 per successful referral
- 🎮 **Mini Games** - Head & Tail, Spin Wheel, Dice Roll, Number Prediction
- 🔑 **API Token System** - Generate and manage API tokens for automation
- 📝 **Transaction History** - Track all financial activities
- 👤 **User Profile** - Manage account settings and preferences
- ⚙️ **Admin Dashboard** - Full system management and analytics
- 🤖 **Telegram Ready** - Architecture prepared for bot integration

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- npm or yarn
- MongoDB/Firebase account

### Installation

```bash
# Clone repository
git clone https://github.com/verifypiyush-sketch/blackcorewallet.git
cd blackcorewallet

# Install backend dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..

# Setup environment variables
cp .env.example .env
```

### Configuration

Edit `.env` and add:
```
JWT_SECRET=your_secret_key
MONGODB_URI=your_mongodb_uri
FIREBASE_PROJECT_ID=your_firebase_project
```

### Running

```bash
# Development mode
npm run dev

# Production
npm start

# Frontend only
npm run client
```

## 📁 Project Structure

```
blackcorewallet/
├── server.js                 # Express server
├── config/                   # Configuration files
├── middleware/               # Express middleware
├── routes/                   # API routes
├── controllers/              # Route controllers
├── models/                   # Database models
├── utils/                    # Utility functions
├── client/                   # React frontend
└── docs/                     # Documentation
```

## 🔐 Authentication

- Phone number + Password based login
- JWT token generation
- Bcrypt password hashing
- Session management

## 💳 Wallet Features

- Minimum withdrawal: ₹10
- Maximum withdrawal: ₹10,000
- Supported methods: UPI, Paytm, PhonePe, Google Pay
- Real-time balance updates

## 👥 Referral System

- Unique referral code per user
- ₹5 reward per successful signup
- Leaderboard ranking
- Referral analytics

## 🎮 Games

- **Head & Tail** - 50/50 chance
- **Spin Wheel** - Random multiplier
- **Dice Roll** - 1-6 outcomes
- **Number Prediction** - Guess number

## 📊 Admin Panel

- User management
- Transaction oversight
- Withdrawal approval
- System settings
- Announcements
- Gateway control

## 🔑 API Token System

Example API:
```bash
GET /api/v1/api-management/public/balance?token=BCW_XXXXXXXXXXXX

Response:
{
  "status": true,
  "user": "Piyush",
  "balance": 520.00
}
```

## 🛡️ Security

- Bcrypt password hashing
- JWT authentication
- Rate limiting
- CSRF protection
- XSS prevention
- Input validation
- Secure headers with Helmet

## 🚀 Deployment

### Vercel
```bash
vercel deploy
```

### Firebase Hosting
```bash
firebase deploy
```

### Docker
```bash
docker build -t blackcorewallet .
docker run -p 5000:5000 blackcorewallet
```

## 📄 API Documentation

See [API.md](./docs/API.md) for complete endpoint documentation.

## 🤝 Contributing

Contributions welcome! Please read CONTRIBUTING.md first.

## 📝 License

MIT License - See LICENSE file

## 🙏 Support

For issues and support, contact: support@blackcorewallet.com

---

**Made with ❤️ by BlackCore Team**