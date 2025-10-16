import mongoose from "mongoose";
import { Schema } from "mongoose";

const GenreSchema = new Schema({
    Name: { type: String, required: true },
    Description: { type: String, required: true },
    CreatedAt: { type: Date, default: Date.now }
});

export const Genre = mongoose.model("Genre", GenreSchema);