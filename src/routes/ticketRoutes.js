import express from 'express';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';
import {
    purchaseTicket,
    getTickets,
    getTicketById,
    updateTicket,
    cancelTicket
} from '../controllers/ticketController.js';

const router = express.Router();

router.post('/', auth, role('Attendee') ,purchaseTicket);
router.get('/', auth, role('organizer'), getTickets);
router.get('/:id', auth, role('Attendee') ,getTicketById);
router.put('/:id', auth, role('Attendee') ,updateTicket);
router.delete('/:id', auth ,role('Attendee') ,cancelTicket);

export default router;