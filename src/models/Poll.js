import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: { type: [optionSchema], validate: v => v.length >= 2 }
});

const pollSchema = new mongoose.Schema({
  title: { type: String, required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  questions: { type: [questionSchema], validate: v => v.length >= 1 }
}, { timestamps: true, versionKey: false });

export default mongoose.model('Poll', pollSchema);