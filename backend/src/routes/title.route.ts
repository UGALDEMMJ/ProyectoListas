import express from 'express';
import { TitleController } from '../controllers/title.controller';
import authMiddleware from '../middleware/authMiddleware';

const titleRouter = express.Router();
const titleController = new TitleController();

titleRouter.get('/', authMiddleware, titleController.getAllTitles);
titleRouter.get('/:titleId', authMiddleware, titleController.getTitleById);
titleRouter.post('/', authMiddleware, titleController.createTitle);
titleRouter.put('/:titleId', authMiddleware, titleController.updateTitle);
titleRouter.delete('/:titleId', authMiddleware, titleController.deleteTitle);

export default titleRouter;