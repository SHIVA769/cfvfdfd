import express from 'express';
import http from 'http';
import mongoose from 'mongoose';
import foodRouter from './backend/routes/foodRoute.js';

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());
app.use('/images', express.static('uploads'));

// MongoDB Atlas connection
mongoose.connect("mongodb+srv://MUSKANPROJECT12345@cluster0.iurfgu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/food', foodRouter);

// Start server
server.listen(3000, () => {
  console.log('Server is running on port 3000');
});

