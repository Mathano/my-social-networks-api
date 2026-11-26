import mongoose from 'mongoose';

const carpoolSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  departureLocation: { type: String, required: true },
  departureTime: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  availableSeats: { type: Number, required: true, min: 1 },
  maxDelayMinutes: { type: Number, required: true, min: 0 },
  passengers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true, versionKey: false });

export default mongoose.model('Carpool', carpoolSchema);