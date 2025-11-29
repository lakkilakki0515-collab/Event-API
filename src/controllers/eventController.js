import database from "../database/memory.js";

export const createEvent = (req, res) => {
    const { title, description, date, location } = req.body;
    const newEvent = {
        id: database.events.length + 1,
        title,
        description,
        date,
        location,
        organizerId: req.user.id,
    };
    database.events.push(newEvent);
    res.status(201).json(newEvent);
};

export const getAllEvents = (req, res) => {
    res.json(database.events);
};

export const getEventById = (req, res) => {
    const eventId = Number(req.params.id);
    const event = database.events.find(e => e.id === eventId);
    if (!event) {
        return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
};
export const updateEvent = (req, res) => {
    const eventId = Number(req.params.id);
    const updatedEvent = req.body;
    const eventIndex = database.events.findIndex(e => e.id === eventId);
    if (eventIndex === -1) {
        return res.status(404).json({ error: 'Event not found' });
    }
    database.events[eventIndex] = { ...database.events[eventIndex], ...updatedEvent };
    res.json(database.events[eventIndex]);
};
export const deleteEvent = (req, res) => {
    const eventId = Number(req.params.id);
    const eventIndex = database.events.findIndex(e => e.id === eventId); 
    if (eventIndex === -1) {
        return res.status(404).json({ error: 'Event not found' });
    }
    database.events.splice(eventIndex, 1);
    res.sendStatus(204);
};

