import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  location: { type: String, required: true },
  coverPhoto: { type: String, default: '' },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  organizers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  group: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', default: null },
  hasTicketing: { type: Boolean, default: false },
  hasShoppingList: { type: Boolean, default: false },
  hasCarpooling: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

export default mongoose.model('Event', eventSchema);