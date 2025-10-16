import mongoose from "mongoose";
import { Schema } from "mongoose";

const UserRolSchema = new Schema({
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    RolId: { type: mongoose.Schema.Types.ObjectId, ref: 'Rol', required: true },
    AssignedAt: { type: Date, default: Date.now }
});

export const UserRol = mongoose.model('UserRol', UserRolSchema);