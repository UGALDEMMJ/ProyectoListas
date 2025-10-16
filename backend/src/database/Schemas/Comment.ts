import mongoose, { Types } from "mongoose";
import { Schema } from "mongoose";

const CommentSchema = new Schema({
    Text: { type: String, required: true },
    User: { type: Types.ObjectId, ref: "User", required: true },
    Reactions: [{ type: Types.ObjectId, ref: "Reactions", default: null }],
    CreatedAt: { type: Date, default: Date.now },

    reactionCount: { type: Map, of: Number, default: {} }
});

export const Comment = mongoose.model("Comment", CommentSchema);