import express from 'express';
import Poll from '../models/Poll.js';
import Event from '../models/Event.js';

const router = express.Router();

// CREATE sondage (par un organisateur de l'événement)
router.post('/', async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });

    const isOrganizer = event.organizers.some(id => id.toString() === req.body.createdBy);
    if (!isOrganizer) {
      return res.status(403).json({ message: 'Seul un organisateur peut créer un sondage.' });
    }

    const poll = await Poll.create(req.body);
    return res.status(201).json(poll);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// VOTE (1 seule réponse choisie par question et par participant)
router.post('/:id/vote', async (req, res) => {
  try {
    const { userId, questionId, optionId } = req.body;
    const poll = await Poll.findById(req.params.id);
    if (!poll) return res.status(404).json({ message: 'Sondage introuvable' });

    const question = poll.questions.id(questionId);
    if (!question) return res.status(404).json({ message: 'Question introuvable' });

    question.options.forEach(opt => {
      opt.votes = opt.votes.filter(id => id.toString() !== userId);
    });

    const selectedOption = question.options.id(optionId);
    if (!selectedOption) return res.status(404).json({ message: 'Option introuvable' });

    selectedOption.votes.push(userId);
    await poll.save();
    return res.status(200).json(poll);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const polls = await Poll.find(filter);
    return res.status(200).json(polls);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) return res.status(404).json({ message: 'Sondage introuvable' });
    return res.status(200).json(poll);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const poll = await Poll.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!poll) return res.status(404).json({ message: 'Sondage introuvable' });
    return res.status(200).json(poll);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const poll = await Poll.findByIdAndDelete(req.params.id);
    if (!poll) return res.status(404).json({ message: 'Sondage introuvable' });
    return res.status(200).json({ message: 'Sondage supprimé', poll });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;