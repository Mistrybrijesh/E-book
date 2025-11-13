require("dotenv").config();
const express = require('express');
const connectDB = require('./config/db'); 
const cors = require("cors");
const path = require("path");
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Middleware for CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use((err, req, res, next) => {
  console.error('🔥 Error caught:', err.stack); // 👈 this prints the full error
  res.status(500).json({ message: 'Server error' });
});

// Connect to Database
connectDB();

// Middleware for JSON parsing
app.use(express.json());


// Static folder for uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/books',bookRoutes);
app.use('/api/ai', aiRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
