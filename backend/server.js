const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const shoppingRoutes = require('./routes/shoppingRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/shopping', shoppingRoutes);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));
  })
  .catch(err => console.error(err));
