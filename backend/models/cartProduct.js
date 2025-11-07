import mongoose from 'mongoose';

const addToCartSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId, // Use ObjectId for proper reference
    ref: 'product',
    required: true,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Assuming users are stored with ObjectId
    ref: 'user',
    required: true,
  },
}, {
  timestamps: true,
});

const addToCartModel = mongoose.model('addToCart', addToCartSchema);

export default addToCartModel;
