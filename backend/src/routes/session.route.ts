import express from 'express';
import { SessionController } from '../controllers/session.controller';
import authMiddleware from '../middleware/authMiddleware';

const sessionRouter = express.Router();
const sessionController = new SessionController();


sessionRouter.get('/:sessionId', authMiddleware, sessionController.getSessionById);
sessionRouter.post('/', authMiddleware, sessionController.createSession);
sessionRouter.delete('/:sessionId', authMiddleware, sessionController.deleteSession);
sessionRouter.get('/token/:token', sessionController.getSessionByToken);
sessionRouter.get('/signup/:signUpToken', sessionController.getSessionBySignUpToken);

export default sessionRouter;