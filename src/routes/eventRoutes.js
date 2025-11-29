import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import { createEvent, getAllEvents, getEventById, updateEvent, deleteEvent } from '../controllers/eventController.js';

const router = express.Router();
router.post('/', auth, role(["organizer"]), createEvent);
router.get('/', auth, getAllEvents);
router.get('/:id', auth, getEventById);
router.put('/:id', auth, role(["organizer"]), updateEvent);
router.delete('/:id', auth, role(["organizer"]), deleteEvent);

export default router;