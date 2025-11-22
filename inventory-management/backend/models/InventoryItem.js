const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: String,
  category: String,
  supplier: String,
  price: Number,
  quantity: Number,
  location: String,
  expiryDate: Date,
});

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
