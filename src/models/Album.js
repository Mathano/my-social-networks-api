import mongoose from 'mongoose';

const photoCommentSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const photoSchema = new mongoose.Schema({
  url: { type: String, required: true },
  caption: { type: String, default: '' },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
  comments: [photoCommentSchema]
});

const albumSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  photos: [photoSchema]
}, { timestamps: true, versionKey: false });

export default mongoose.model('Album', albumSchema);