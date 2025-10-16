import express from "express";
import { CommentController } from "../controllers/comment.controller";
import authMiddleware from "../middleware/authMiddleware";

const routerComment = express.Router();

const commentController = new CommentController();

routerComment.post('/:titleId', authMiddleware, commentController.addCommentToTitle);
routerComment.get('/:titleId', authMiddleware, commentController.getCommentsByTitle);
routerComment.put('/:commentId', authMiddleware, commentController.updateComment);
routerComment.delete('/:commentId/:titleId', authMiddleware, commentController.deleteComment);

export default routerComment;