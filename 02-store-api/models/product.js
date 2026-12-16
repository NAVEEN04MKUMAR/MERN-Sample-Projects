const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name must be provided'],
  },
  price: {
    type: Number,
    required: [true, 'Product price must be provided'],
  },
  featured: {
    type: Boolean,
    default: false,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  createdAt: {
    type: Date,
    // pass the function (not Date.now()) so each document gets its own timestamp
    default: Date.now,
  },
  company: {
    type: String,
    enum: {
      values: ['Company A', 'Company B', 'Company C', 'Company D'],
      message: '{VALUE} is not supported',
    },
  },
});

module.exports = mongoose.model('Product', ProductSchema);
