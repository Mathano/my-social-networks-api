import mongoose from 'mongoose';

const shoppingItemSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  arrivalTime: { type: String, required: true }
}, { timestamps: true, versionKey: false });

export default mongoose.model('ShoppingItem', shoppingItemSchema);