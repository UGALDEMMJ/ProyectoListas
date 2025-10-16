import express from 'express';
import { UserController } from '../controllers/user.controller';
import authMiddleware from '../middleware/authMiddleware';

const userRouter = express.Router();
const userController = new UserController();

userRouter.get('/', authMiddleware, userController.getAllUsers);
userRouter.get('/:userId', authMiddleware, userController.getUserById);
userRouter.post('/', authMiddleware, userController.createUser);
userRouter.put('/:userId', authMiddleware, userController.updateUser);
userRouter.delete('/:userId', authMiddleware, userController.deleteUser);

export default userRouter;