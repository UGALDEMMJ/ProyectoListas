import { RRelation } from "../database/Schemas/ReactionRelation";

export class RRelationService {
    
    addReactionToTargetService = async (userId: string, reactionTypeId: string, targetType: "Title" | "Comment", targetId: string) => {
        const newRelation = new RRelation({ User: userId, ReactionType: reactionTypeId, TargetType: targetType, TargetId: targetId });
        return await newRelation.save();
    }

    updateRReactionByIdService = async (userId: string, reactionTypeId: string, targetType: "Title" | "Comment", targetId: string) => {
        return await RRelation.findOneAndUpdate({ User: userId, TargetType: targetType, TargetId: targetId }, { ReactionType: reactionTypeId }, { new: true });
    }

    removeReactionFromTargetService = async (userId: string, reactionTypeId: string, targetType: "Title" | "Comment") => {
        return await RRelation.findOneAndDelete({ User: userId, ReactionType: reactionTypeId, TargetType: targetType });
    }

    getTargetReactionsService = async (targetId: string) => {
        return await RRelation.find({ TargetId: targetId }).populate('ReactionType');
    }
}