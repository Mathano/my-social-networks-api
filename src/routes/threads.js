import express from 'express';
import Thread from '../models/Thread.js';

const router = express.Router();

// CREATE (lié à 1 groupe OU 1 événement mais pas les deux)
router.post('/', async (req, res) => {
  try {
    const hasGroup = Boolean(req.body.group);
    const hasEvent = Boolean(req.body.event);
    if ((hasGroup && hasEvent) || (!hasGroup && !hasEvent)) {
      return res.status(400).json({
        message: 'Un fil de discussion doit être lié à 1 groupe OU 1 événement, jamais les deux.'
      });
    }
    const thread = await Thread.create(req.body);
    return res.status(201).json(thread);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Ajouter un message dans le fil
router.post('/:id/messages', async (req, res) => {
  try {
    const thread = await Thread.findByIdAndUpdate(
      req.params.id,
      { $push: { messages: req.body } },
      { new: true }
    );
    if (!thread) return res.status(404).json({ message: 'Fil de discussion introuvable' });
    return res.status(201).json(thread);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Commenter un message du fil
router.post('/:id/messages/:messageId/comments', async (req, res) => {
  try {
    const thread = await Thread.findOneAndUpdate(
      { _id: req.params.id, 'messages._id': req.params.messageId },
      { $push: { 'messages.$.comments': req.body } },
      { new: true }
    );
    if (!thread) return res.status(404).json({ message: 'Fil ou message introuvable' });
    return res.status(201).json(thread);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.group) filter.group = req.query.group;
    if (req.query.event) filter.event = req.query.event;
    const threads = await Thread.find(filter);
    return res.status(200).json(threads);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const thread = await Thread.findById(req.params.id);
    if (!thread) return res.status(404).json({ message: 'Fil introuvable' });
    return res.status(200).json(thread);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const thread = await Thread.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!thread) return res.status(404).json({ message: 'Fil introuvable' });
    return res.status(200).json(thread);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const thread = await Thread.findByIdAndDelete(req.params.id);
    if (!thread) return res.status(404).json({ message: 'Fil introuvable' });
    return res.status(200).json({ message: 'Fil supprimé', thread });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;