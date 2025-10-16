import mongoose, { Types } from "mongoose";
import { Schema } from "mongoose";

const ReactionRelationSchema = new Schema({
   User: {type: Types.ObjectId, ref: "User", required: true},
   ReactionType: {type: Types.ObjectId, ref: "Reaction", required: true},
   TargetType: {type: String, enum:["Title", "Comment"], required: true},
   TargetId: {type: Types.ObjectId, required: true},
},{ timestamps: true});

ReactionRelationSchema.index({User: 1, ReactionType: 1, TargetType: 1}, {unique: true});

export const RRelation = mongoose.model("RRelation",ReactionRelationSchema);

