const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const connectDB = require('./src/config/db');
const errorHandler = require('./src/middleware/errorHandler');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./src/routes/auth');
const portfolio = require('./src/routes/portfolio');
const trading = require('./src/routes/trading');
const achievements = require('./src/routes/achievements');
const store = require('./src/routes/store');
const stocks = require('./src/routes/stocks');
const analytics = require('./src/routes/analytics');

const app = express();

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Set security headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Mount routers
app.use('/api/auth', auth);
app.use('/api/portfolio', portfolio);
app.use('/api/trading', trading);
app.use('/api/achievements', achievements);
app.use('/api/store', store);
app.use('/api/stocks', stocks);
app.use('/api/analytics', analytics);

// Custom error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
