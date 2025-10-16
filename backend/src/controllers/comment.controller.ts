import { Request, Response } from 'express';
import { CommentService } from '../services/comment.service';
import { TitleService } from '../services/title.service';

const commentService = new CommentService();

export class CommentController {

    async addCommentToTitle(req: Request, res: Response) {
        try {
            const { titleId } = req.params as {
                titleId: string;
            };
            const { userId, text, reactionCount } = req.body as {
                userId: string;
                text: string;
                reactionCount:{};
            };
            const result = await commentService.createCommentService(userId, text, reactionCount, titleId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to add comment to title' });
            }
            res.status(201).json({ message: 'Comment added to title successfully', comment: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getCommentsByTitle(req: Request, res: Response) {
        try {
            const { titleId } = req.params as {
                titleId: string;
            };
            const result = await commentService.getCommentsByTitleIdService(titleId);
            if (!result) {
                return res.status(404).json({ message: 'No comments found for this title' });
            }
            res.status(200).json({ message: "succes", comments: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateComment(req: Request, res: Response) {
        try {
            const { commentId } = req.params as {
                commentId: string;
            };
            const { text } = req.body as {
                text: string;
            };
            const result = await commentService.updateCommentByIdService(commentId, text);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update comment' });
            }
            res.status(200).json({ message: 'Comment updated successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteComment(req: Request, res: Response) {
        try {
            const {titleId} = req.params as {
                titleId: string;
            };
            const { commentId } = req.params as {
                commentId: string;
            };
            const result = await commentService.deleteCommentByIdService(commentId, titleId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete comment' });
            }
            res.status(200).json({ message: 'Comment deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}

