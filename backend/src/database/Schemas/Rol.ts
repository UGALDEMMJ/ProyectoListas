import mongoose from "mongoose";
import { Schema } from "mongoose";

const RolSchema = new Schema({
    Name: { type: String, required: true },
    Permissions: { type: [String], required: true },
    CreatedAt: { type: Date, default: Date.now }
});

export const Rol = mongoose.model("Rol", RolSchema);