import express from 'express';
import Group from '../models/Group.js';

const router = express.Router();

// CREATE (1+ admin et 1+ membre obligatoires)
router.post('/', async (req, res) => {
  try {
    if (!req.body.admins || req.body.admins.length === 0) {
      return res.status(400).json({ message: 'Un groupe doit avoir au moins 1 administrateur.' });
    }
    const members = Array.from(new Set([...(req.body.members || []), ...req.body.admins]));
    const group = await Group.create({ ...req.body, members });
    return res.status(201).json(group);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.name) filter.name = new RegExp(req.query.name, 'i');
    const groups = await Group.find(filter).populate('admins members', 'firstname lastname email');
    return res.status(200).json(groups);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate('admins members', 'firstname lastname email');
    if (!group) return res.status(404).json({ message: 'Groupe introuvable' });
    return res.status(200).json(group);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!group) return res.status(404).json({ message: 'Groupe introuvable' });
    return res.status(200).json(group);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const group = await Group.findByIdAndDelete(req.params.id);
    if (!group) return res.status(404).json({ message: 'Groupe introuvable' });
    return res.status(200).json({ message: 'Groupe supprimé', group });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;