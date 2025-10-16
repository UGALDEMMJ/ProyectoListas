import { Reaction } from "../database/Schemas/Reaction";

export class ReactionService {
    
    getAllReactionsService = async () => {
        return await Reaction.find();
    }

    createReactionService = async (type: string, content: string) => {
        const newReaction = new Reaction({ Type: type, Content: content });
        return await newReaction.save();
    }

    updateReactionByIdService = async (id: string, type: string, content: string) => {
        return await Reaction.findByIdAndUpdate(id, { Type: type, Content: content }, { new: true });
    }

    deleteReactionByIdService = async (id: string) => {
        return await Reaction.findByIdAndDelete(id);
    }
}
