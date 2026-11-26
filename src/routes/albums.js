import express from 'express';
import Album from '../models/Album.js';
import Event from '../models/Event.js';

const router = express.Router();

// CREATE album lié à un événement
router.post('/', async (req, res) => {
  try {
    const album = await Album.create(req.body);
    return res.status(201).json(album);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Ajouter une photo (par un participant de l'événement)
router.post('/:id/photos', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album introuvable' });

    const event = await Event.findById(album.event);
    const isParticipant = event.members.some(id => id.toString() === req.body.postedBy) ||
                          event.organizers.some(id => id.toString() === req.body.postedBy);
    if (!isParticipant) {
      return res.status(403).json({ message: 'Seul un participant de l’événement peut poster une photo.' });
    }

    album.photos.push(req.body);
    await album.save();
    return res.status(201).json(album);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// Commenter une photo (par un participant de l'événement)
router.post('/:id/photos/:photoId/comments', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album introuvable' });

    const event = await Event.findById(album.event);
    const isParticipant = event.members.some(id => id.toString() === req.body.author) ||
                          event.organizers.some(id => id.toString() === req.body.author);
    if (!isParticipant) {
      return res.status(403).json({ message: 'Seul un participant de l’événement peut commenter une photo.' });
    }

    const photo = album.photos.id(req.params.photoId);
    if (!photo) return res.status(404).json({ message: 'Photo introuvable' });

    photo.comments.push(req.body);
    await album.save();
    return res.status(201).json(album);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// SEARCH / LIST
router.get('/', async (req, res) => {
  try {
    const filter = req.query.event ? { event: req.query.event } : {};
    const albums = await Album.find(filter);
    return res.status(200).json(albums);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

// READ
router.get('/:id', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album introuvable' });
    return res.status(200).json(album);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const album = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!album) return res.status(404).json({ message: 'Album introuvable' });
    return res.status(200).json(album);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const album = await Album.findByIdAndDelete(req.params.id);
    if (!album) return res.status(404).json({ message: 'Album introuvable' });
    return res.status(200).json({ message: 'Album supprimé', album });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

export default router;