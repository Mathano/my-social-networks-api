import express from 'express';
import Carpool from '../models/Carpool.js';
import Event from '../models/Event.js';

const router = express.Router();

// CREATE (si covoiturage activé sur l'événement)
router.post('/', async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    if (!event.hasCarpooling) {
      return res.status(400).json({ message: 'Le covoiturage n’est pas activé sur cet événement.' });
    }
    const carpool = await Carpool.create(req.body);
    return res.status(201).json(carpool);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Réserver une place
router.post('/:id/book', async (req, res) => {
  try {
    const carpool = await Carpool.findById(req.params.id);
    if (!carpool) return res.status(404).json({ message: 'Trajet introuvable' });
    if (carpool.passengers.length >= carpool.availableSeats) {
      return res.status(400).json({ message: 'Plus de places disponibles.' });
    }
    if (!carpool.passengers.includes(req.body.userId)) {
      carpool.passengers.push(req.body.userId);
      await carpool.save();
    }
    return res.status(200).json(carpool);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const carpools = await Carpool.find(filter).populate('driver passengers', 'firstname lastname');
    return res.status(200).json(carpools);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const carpool = await Carpool.findById(req.params.id);
    if (!carpool) return res.status(404).json({ message: 'Trajet introuvable' });
    return res.status(200).json(carpool);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const carpool = await Carpool.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!carpool) return res.status(404).json({ message: 'Trajet introuvable' });
    return res.status(200).json(carpool);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const carpool = await Carpool.findByIdAndDelete(req.params.id);
    if (!carpool) return res.status(404).json({ message: 'Trajet introuvable' });
    return res.status(200).json({ message: 'Trajet supprimé', carpool });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;