import mongoose from "mongoose";
import { Schema, Types } from "mongoose";

const LibrarySchema = new Schema({
    Name: { type: String, required: true, default: "My Library" },
    Owner: { type: Types.ObjectId, ref: "User", required: true },
    Titles: [{type: Types.ObjectId, ref: "Titles"}],
    CreatedAt: { type: Date, default: Date.now }
})

export const Library = mongoose.model("Library", LibrarySchema);