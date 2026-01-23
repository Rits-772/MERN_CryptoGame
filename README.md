# CryptoGame - MERN Stack Edition

A gamified virtual stock trading platform where users can trade, manage portfolios, complete quests, and earn rewards. Built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS for a premium dark-themed experience.

## Features

- **Authentication**: Secure JWT-based login/signup with cookie storage.
- **Real-time Trading**: Buy and sell stocks with real-time price data (via Finnhub API).
- **Portfolio Management**: Track holdings, net worth, and profit/loss in real-time.
- **Gamification**:
  - **Level System**: Earn XP for trading and growing your portfolio.
  - **Daily Quests**: Complete challenges for bonus rewards.
  - **Achievements**: Unlock badges for milestones.
  - **Rewards Store**: Redeem XP for cash injections or profile boosts.
- **Interactive UI**: Premium dark mode with glassmorphism, animations (Framer Motion), and responsive charts.

## Tech Stack

- **Frontend**: React (Vite), Redux Toolkit, Tailwind CSS, Framer Motion, React Router.
- **Backend**: Node.js, Express.js, Mongoose.
- **Database**: MongoDB.
- **External API**: Finnhub (Stock Data).

## Prerequisites

- Node.js (v14+)
- MongoDB (Local or Atlas)
- Finnhub API Key (Get one free at https://finnhub.io/)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rits-772/MERN_CryptoGame.git
   cd MERN_CryptoGame
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   cp .env.example .env
   # Update .env with your MONGODB_URI and STOCK_API_KEY
   
   # Seed Database (Optional)
   node src/scripts/seed.js
   
   # Start Server
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Start Dev Server
   npm run dev
   ```

## Docker Setup

Run the entire application with one command:

```bash
docker-compose up --build
```

The frontend will be available at `http://localhost:3000` and backend at `http://localhost:5000`.

## API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/portfolio` | Get user holdings |
| POST | `/api/trading/buy` | Buy stock |
| POST | `/api/trading/sell` | Sell stock |
| GET | `/api/stocks/quote/:symbol` | Get stock quote |

## License

MIT
