import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';

import userRoutes from './src/routes/users.js';
import groupRoutes from './src/routes/groups.js';
import eventRoutes from './src/routes/events.js';
import threadRoutes from './src/routes/threads.js';
import albumRoutes from './src/routes/albums.js';
import pollRoutes from './src/routes/polls.js';
import ticketingRoutes from './src/routes/ticketing.js';
import shoppingListRoutes from './src/routes/shoppingLists.js';
import carpoolRoutes from './src/routes/carpools.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/threads', threadRoutes);
app.use('/api/albums', albumRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/ticketing', ticketingRoutes);
app.use('/api/shopping-lists', shoppingListRoutes);
app.use('/api/carpools', carpoolRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur My Social Networks API lancé sur http://localhost:${PORT}`);
});