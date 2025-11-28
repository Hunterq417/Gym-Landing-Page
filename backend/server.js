const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
// Configure CORS for frontend deployments
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://your-netlify-site.netlify.app', // Replace with your Netlify site URL
    'https://*--gym-landing-page.netlify.app' // For Netlify branch deploys
  ],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gym_landing';
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.warn('MongoDB connection failed, running without database:', error.message);
        // Don't exit process, allow app to run without DB for development
    }
};

// Routes with error handling
try {
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/contact', require('./routes/contact'));
    app.use('/api/membership', require('./routes/membership'));
} catch (error) {
    console.warn('Routes loading error:', error.message);
}

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ message: 'Gym Landing Page API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();
    } catch (error) {
        console.log('Starting server without database connection');
    }
    
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📱 Frontend: http://localhost:3000`);
        console.log(`🔗 Backend API: http://localhost:${PORT}/api`);
        console.log(`💚 Health Check: http://localhost:${PORT}/api/health`);
    });
};

startServer().catch(error => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
