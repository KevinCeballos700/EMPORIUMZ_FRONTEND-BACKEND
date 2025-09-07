// backend/models/Order.js
const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  userName:    { type: String, required: true },
  userContact: { type: String, required: true },
  items:      [
    {
      productId: String,
      name:      String,
      qty:       Number,
      unitPrice: Number,
      subtotal:  Number
    }
  ],
  total:      { type: Number, required: true },
  address:    { type: String, default: 'No especificada' },
  message:    String,
  payment:    String,
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
