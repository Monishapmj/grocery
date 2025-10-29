const mongoose = require('mongoose');

const ShoppingItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  category: { type: String, required: true },
  status: { type: String, enum: ['Bought', 'Pending'], default: 'Pending' }
});

module.exports = mongoose.model('ShoppingItem', ShoppingItemSchema);
