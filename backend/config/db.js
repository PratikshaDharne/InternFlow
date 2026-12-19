const mongoose = require('mongoose');

// Connect to MongoDB using the URL stored in .env
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
};

module.exports = connectDB;
