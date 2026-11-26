import express from 'express';
import ShoppingItem from '../models/ShoppingItem.js';
import Event from '../models/Event.js';

const router = express.Router();

// CREATE (unique par événement si shopping list activée)
router.post('/', async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    if (!event.hasShoppingList) {
      return res.status(400).json({ message: 'La shopping list n’est pas activée sur cet événement.' });
    }

    const cleanName = (req.body.name || '').trim();
    const escapedName = cleanName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const exists = await ShoppingItem.findOne({
      event: event._id,
      name: { $regex: new RegExp(`^${escapedName}$`, 'i') }
    });
    if (exists) {
      return res.status(409).json({ message: 'Cet article est déjà apporté par quelqu’un sur cet événement.' });
    }

    const item = await ShoppingItem.create({ ...req.body, name: cleanName });
    return res.status(201).json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const items = await ShoppingItem.find(filter).populate('user', 'firstname lastname');
    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const item = await ShoppingItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Article introuvable' });
    return res.status(200).json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const item = await ShoppingItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ message: 'Article introuvable' });
    return res.status(200).json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const item = await ShoppingItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Article introuvable' });
    return res.status(200).json({ message: 'Article supprimé', item });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;