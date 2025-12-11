const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  sku: { type: String, unique: true },
  quantity: { type: Number, default: 0 },
  price: Number,
  supplier: String,
  reorderLevel: { type: Number, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
