import mongoose from "mongoose";
import { Schema } from "mongoose";

const ReactionSchema = new Schema({
    Type: { type: String, required: true },
    Content : { type: String, required: true },
})

export const Reaction = mongoose.model("Reaction", ReactionSchema);