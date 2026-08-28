import express from 'express';
import professionalController from '../controllers/professionals.js';
import { verifyRole, verifyToken } from '../middleware/autentificacion.js';

const route = express.Router();

route.post('/',verifyToken,verifyRole(["admin"]), professionalController.create);
route.put('/:id',verifyToken, verifyRole(["admin"]),professionalController.update);
route.get('/:id', professionalController.getOne);
route.get('/', professionalController.getAll);
route.delete('/:id', verifyToken, verifyRole(["admin"]),professionalController.delete);

export default route;