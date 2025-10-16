import express from 'express';
import authMiddleware from '../middleware/authMiddleware';
import { ReactionController } from '../controllers/reaction.controller';

const routerReaction = express.Router();
const reactionController = new ReactionController();

routerReaction.get('/', reactionController.getAllReactions);
routerReaction.post('/', authMiddleware, reactionController.createReaction);
routerReaction.put('/:reactionId', authMiddleware, reactionController.updateReaction);
routerReaction.delete('/:reactionId', authMiddleware, reactionController.deleteReaction);

routerReaction.post('/add', authMiddleware, reactionController.addReactionToTarget);
routerReaction.put('/update', authMiddleware, reactionController.updateReactionOnTarget);
routerReaction.delete('/remove', authMiddleware, reactionController.removeReactionFromTarget);
routerReaction.get('/target/:targetId', reactionController.getReactionsForTarget);

export default routerReaction;