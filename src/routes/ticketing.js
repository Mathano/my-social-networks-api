import express from 'express';
import TicketType from '../models/TicketType.js';
import Ticket from '../models/Ticket.js';
import Event from '../models/Event.js';

const router = express.Router();

// --- TYPES DE BILLETS (CRUDS) ---
router.post('/types', async (req, res) => {
  try {
    const event = await Event.findById(req.body.event);
    if (!event) return res.status(404).json({ message: 'Événement introuvable' });
    if (event.visibility !== 'public' || !event.hasTicketing) {
      return res.status(400).json({ message: 'La billetterie nécessite un événement public avec billetterie activée.' });
    }
    const ticketType = await TicketType.create(req.body);
    return res.status(201).json(ticketType);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.get('/types', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const types = await TicketType.find(filter);
    return res.status(200).json(types);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.get('/types/:id', async (req, res) => {
  try {
    const type = await TicketType.findById(req.params.id);
    if (!type) return res.status(404).json({ message: 'Type de billet introuvable' });
    return res.status(200).json(type);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put('/types/:id', async (req, res) => {
  try {
    const type = await TicketType.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!type) return res.status(404).json({ message: 'Type de billet introuvable' });
    return res.status(200).json(type);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/types/:id', async (req, res) => {
  try {
    const type = await TicketType.findByIdAndDelete(req.params.id);
    if (!type) return res.status(404).json({ message: 'Type de billet introuvable' });
    return res.status(200).json({ message: 'Type de billet supprimé', type });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// --- BILLETS ACHETÉS (CRUDS + 1 billet max par personne extérieure) ---
router.post('/buy', async (req, res) => {
  try {
    const ticketType = await TicketType.findById(req.body.ticketType);
    if (!ticketType) return res.status(404).json({ message: 'Type de billet introuvable' });

    if (ticketType.sold >= ticketType.quantity) {
      return res.status(400).json({ message: 'Stock épuisé pour ce type de billet.' });
    }

    const alreadyBought = await Ticket.findOne({
      event: ticketType.event,
      email: (req.body.email || '').toLowerCase().trim()
    });
    if (alreadyBought) {
      return res.status(409).json({ message: 'Une personne extérieure ne peut obtenir qu’un seul billet par événement.' });
    }

    const ticket = await Ticket.create({
      event: ticketType.event,
      ticketType: ticketType._id,
      lastname: req.body.lastname,
      firstname: req.body.firstname,
      email: req.body.email,
      address: req.body.address,
      purchasedAt: new Date()
    });

    ticketType.sold += 1;
    await ticketType.save();

    return res.status(201).json(ticket);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.get('/tickets', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const tickets = await Ticket.find(filter).populate('ticketType');
    return res.status(200).json(tickets);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.get('/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate('ticketType');
    if (!ticket) return res.status(404).json({ message: 'Billet introuvable' });
    return res.status(200).json(ticket);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put('/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Billet introuvable' });
    return res.status(200).json(ticket);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Billet introuvable' });
    return res.status(200).json({ message: 'Billet supprimé', ticket });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;