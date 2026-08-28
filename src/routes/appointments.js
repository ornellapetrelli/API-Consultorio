import express from 'express';
import appointmentsController from '../controllers/appointments.js';
import { verifyRole, verifyToken } from '../middleware/autentificacion.js';

const route = express.Router();

route.post('/', verifyToken, appointmentsController.create);
route.get('/my', verifyToken, appointmentsController.getMyAppointments);
route.get('/:id', verifyToken, appointmentsController.getOne);
route.get('/',verifyToken,verifyRole(["admin"]), appointmentsController.getAll);
route.patch('/:id/cancel', verifyToken, appointmentsController.cancel);

export default route;
