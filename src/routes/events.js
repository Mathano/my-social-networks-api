import express from 'express';
import Event from '../models/Event.js';
import Group from '../models/Group.js';

const router = express.Router();

// CREATE standard
router.post('/', async (req, res) => {
  try {
    if (!req.body.organizers || req.body.organizers.length === 0) {
      return res.status(400).json({ message: 'Un événement doit avoir au moins 1 organisateur.' });
    }
    const members = Array.from(new Set([...(req.body.members || []), ...req.body.organizers]));
    const event = await Event.create({ ...req.body, members });
    return res.status(201).json(event);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// CREATE depuis un groupe (invite automatiquement tous les membres du groupe)
router.post('/from-group/:groupId', async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId);
    if (!group) return res.status(404).json({ message: 'Groupe introuvable' });

    const creatorId = req.body.organizers?.[0];
    const isAdmin = group.admins.some(id => id.toString() === creatorId);
    if (!isAdmin && !group.allowMemberEvents) {
      return res.status(403).json({ message: 'Les membres ne sont pas autorisés à créer des événements dans ce groupe.' });
    }

    const event = await Event.create({
      ...req.body,
      group: group._id,
      visibility: group.type === 'public' ? 'public' : 'private',
      members: group.members
    });
    return res.status(201).json(event);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.visibility) filter.visibility = req.query.visibility;
    if (req.query.group) filter.group = req.query.group;
    if (req.query.name) filter.name = new RegExp(req.query.name, 'i');
    const events = await Event.find(filter).populate('organizers members', 'firstname lastname email');
    return res.status(200).json(events);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizers members group');
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    return res.status(200).json(event);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    return res.status(200).json(event);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    return res.status(200).json({ message: 'Événement supprimé', event });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;