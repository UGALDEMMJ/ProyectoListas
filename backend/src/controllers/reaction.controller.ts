import { Request, Response } from "express";
import { ReactionService } from "../services/reaction.service";
import { RRelationService } from "../services/reactionRelation.service";

const rrService = new RRelationService();
const reactionService = new ReactionService();

export class ReactionController {
    async getAllReactions(req: Request, res: Response) {
        try {
            const reactions = await reactionService.getAllReactionsService();
            res.status(200).json({ message: "Success", reactions });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async createReaction(req: Request, res: Response) {
        try {
            const { type, content } = req.body as {
                type: string;
                content: string;
            };
            const result = await reactionService.createReactionService(type, content);
            if (!result) {
                return res.status(400).json({ message: 'Failed to create reaction' });
            }
            res.status(201).json({ message: 'Reaction created successfully', reaction: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateReaction(req: Request, res: Response) {
        try {
            const { reactionId } = req.params as {
                reactionId: string;
            };
            const { type, content } = req.body as {
                type: string;
                content: string;
            };
            const result = await reactionService.updateReactionByIdService(reactionId, type, content);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update reaction' });
            }
            res.status(200).json({ message: 'Reaction updated successfully', reaction: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async deleteReaction(req: Request, res: Response) {
        try {
            const { reactionId } = req.params as {
                reactionId: string;
            };
            const result = await reactionService.deleteReactionByIdService(reactionId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to delete reaction' });
            }
            res.status(200).json({ message: 'Reaction deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    //Controller methods for ReactionRelation
    async addReactionToTarget(req: Request, res: Response) {
        try {
            const { userId, reactionTypeId, targetType, targetId } = req.body as {
                userId: string;
                reactionTypeId: string;
                targetType: "Title" | "Comment";
                targetId: string;
            };
            const result = await rrService.addReactionToTargetService(userId, reactionTypeId, targetType, targetId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to add reaction to target' });
            }
            res.status(201).json({ message: 'Reaction added to target successfully', relation: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async updateReactionOnTarget(req: Request, res: Response) {
        try {
            const { userId, reactionTypeId, targetType, targetId } = req.body as {
                userId: string;
                reactionTypeId: string;
                targetType: "Title" | "Comment";
                targetId: string;
            };
            const result = await rrService.updateRReactionByIdService(userId, reactionTypeId, targetType, targetId);
            if (!result) {
                return res.status(400).json({ message: 'Failed to update reaction on target' });
            }
            res.status(200).json({ message: 'Reaction on target updated successfully', relation: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async removeReactionFromTarget(req: Request, res: Response) {
        try {
            const { userId, reactionTypeId, targetType } = req.body as {
                userId: string;
                reactionTypeId: string;
                targetType: "Title" | "Comment";
            };
            const result = await rrService.removeReactionFromTargetService(userId, reactionTypeId, targetType);
            if (!result) {
                return res.status(400).json({ message: 'Failed to remove reaction from target' });
            }
            res.status(200).json({ message: 'Reaction removed from target successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

    async getReactionsForTarget(req: Request, res: Response) {
        try {
            const { targetId } = req.params as {
                targetId: string;
            };
            const result = await rrService.getTargetReactionsService(targetId);
            if (!result) {
                return res.status(404).json({ message: 'No reactions found for this target' });
            }
            res.status(200).json({ message: "Success", reactions: result });
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }

}

