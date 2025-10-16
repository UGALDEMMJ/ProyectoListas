import mongoose from "mongoose";
import { Schema } from "mongoose";

const SessionSchema = new Schema({
    User: { type: String, required: true },
    Token: { type: String, required: true },
    SignUpToken : { type: String, required: false },
    CreatedAt: { type: Date, default: Date.now, expires: 3600 } // Expires in 1 hour
});

export const Session = mongoose.model("Session", SessionSchema);