// models/Inventory.js
const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  sku:     { type: String, required: true, unique: true },
  name:    { type: String, required: true },
  stock:   { type: Number, default: 0 },
  reorder: { type: Number, default: 0 },
  price:   { type: Number, required: true }
});

module.exports = mongoose.model('Inventory', inventorySchema);
