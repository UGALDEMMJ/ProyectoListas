import express from 'express';
import { LibraryController } from '../controllers/library.controller';
import authMiddleware from '../middleware/authMiddleware';

const routerLibrary = express.Router();
const libraryController = new LibraryController();

routerLibrary.get('/:libraryId', authMiddleware, libraryController.getLibraryByLibraryId);
routerLibrary.get('/user/:userId', authMiddleware, libraryController.getLibraryByUserId);
routerLibrary.post('/', authMiddleware, libraryController.createLibrary);
routerLibrary.put('/:libraryId', authMiddleware, libraryController.updateLibrary);
routerLibrary.delete('/:libraryId', authMiddleware, libraryController.deleteLibrary);

export default routerLibrary;