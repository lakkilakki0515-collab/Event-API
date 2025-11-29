import database from '../database/memory.js';

export const purchaseTicket = (req, res) => {
    const { eventId, attendeeId } = req.body;
    const newTicket = {
        id: database.tickets.length + 1, 
        eventId,
        attendeeId,
    };
    database.tickets.push(newTicket);
    res.status(201).json(newTicket);
};

export const getTickets = (req, res) => {
    res.json(database.tickets);
};

export const getTicketById = (req, res) => {
    const ticketId = Number(req.params.id);
    const ticket = database.tickets.find(t => t.id === ticketId);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    res.json(ticket);
};


export const cancelTicket = (req, res) => {
    const ticketId = Number(req.params.id);
    const ticketIndex = database.tickets.findIndex(t => t.id === ticketId); 
    if (ticketIndex === -1) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    database.tickets.splice(ticketIndex, 1);
    res.json({ message: 'Ticket cancelled successfully' });
};

export const updateTicket = (req, res) => {
    const ticketId = Number(req.params.id);
    const updatedTicket = req.body;
    const ticketIndex = database.tickets.findIndex(t => t.id === ticketId);
    if (ticketIndex === -1) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    database.tickets[ticketIndex] = { ...database.tickets[ticketIndex], ...updatedTicket };
    res.json(database.tickets[ticketIndex]);
};
