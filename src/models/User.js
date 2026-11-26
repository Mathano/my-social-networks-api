import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true },
  lastname: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '' },
  city: { type: String, default: '' }
}, { timestamps: true, versionKey: false });

export default mongoose.model('User', userSchema);