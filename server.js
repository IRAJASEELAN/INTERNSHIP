// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json()); 
app.use(cors()); 

// 1. Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/saapaduDB')
  .then(() => console.log('🌿 Connected to MongoDB'))
  .catch(err => console.error('Database connection error:', err));

// 2. UPDATED: The New "Bill" Structure Schema
const orderSchema = new mongoose.Schema({
  orderNo: String,
  status: { type: String, default: "🟢 NEW ORDER" }, // Makes new orders easy to spot!
  
  // Grouping everything into a neat Bill structure
  bill: {
    totalItems: Number,
    grandTotal: Number,
    orderedDishes: Array // The cart items go here
  },
  
  // Saves the exact date and time it was ordered
  orderedAt: { type: Date, default: Date.now } 
});

const Order = mongoose.model('Order', orderSchema);

// 3. API route to receive orders
app.post('/api/place-order', async (req, res) => {
  try {
    const { cartItems, totalCost } = req.body;

    const orderNo = 'ORD-' + Math.floor(10000 + Math.random() * 90000);

    // Calculate how many total items (quantities) they ordered
    let totalItemsCount = 0;
    cartItems.forEach(item => totalItemsCount += item.quantity);

    // Create the new order using our upgraded Bill format
    const newOrder = new Order({
      orderNo: orderNo,
      bill: {
        totalItems: totalItemsCount,
        grandTotal: totalCost,
        orderedDishes: cartItems
      }
    });

    await newOrder.save();
    res.status(201).json({ message: 'Order placed successfully!', orderNo: orderNo });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to place order' });
  }
});

// 4. Start the server
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});