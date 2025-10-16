import { Comment } from "../database/Schemas/Comment";
import { TitleService } from "./title.service";

const titleService = new TitleService();

export class CommentService{

    getCommentsByTitleIdService = async (titleId: string) => {
        return await Comment.find({ Title: titleId }).populate("User");
    }

    createCommentService = async (userId: string, text: string, reactionCount: Record<string, number> = {}, titleId: string, reactions: string[] = []) => {
        const newComment = new Comment({
            Text: text,
            User: userId,
            Reactions: reactions,
            reactionCount: reactionCount
        });
        const result = await newComment.save();
        await titleService.addCommentToTitleService(titleId, result._id.toString());
        return result;
    }

    updateCommentByIdService = async (commentId: string, text: string) => {
        return await Comment.findByIdAndUpdate(commentId, { Text: text }, { new: true });
    }

    deleteCommentByIdService = async (commentId: string, titleId: string) => {
        await titleService.removeCommentFromTitleService(titleId, commentId.toString());
        return await Comment.findByIdAndDelete(commentId);
    }
}