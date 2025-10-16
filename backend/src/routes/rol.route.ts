import express from 'express';
import { RolController } from '../controllers/rol.controller';
import authMiddleware from '../middleware/authMiddleware';

const rolRouter = express.Router();
const rolController = new RolController();

rolRouter.get('/',authMiddleware, rolController.getAllRoles)
rolRouter.get('/:rolId',authMiddleware, rolController.getRolById);
rolRouter.get('/name/:name',authMiddleware, rolController.getRolByName);
rolRouter.post('/',authMiddleware, rolController.createRol);
rolRouter.delete('/:rolId',authMiddleware, rolController.deleteRol);

export default rolRouter;