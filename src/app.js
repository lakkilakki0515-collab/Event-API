import express from 'express';
import morgan from 'morgan';
import userRoutes from './routes/userRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';
import logger from './middleware/logger.js';
import notFound from './middleware/404handler.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.use('/users', userRoutes);
app.use('/events', eventRoutes);
app.use('/tickets', ticketRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;