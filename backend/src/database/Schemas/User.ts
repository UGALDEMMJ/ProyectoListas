import mongoose from "mongoose";
const { Schema } = mongoose; 

const UserSchema = new Schema({
    Name: { type: String, requiered: true },
    Email: { type: String, requiered: true, unique: true },
    Password: { type: String, requiered: true },
    CreatedAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: false },
    UserPicture: { type: String, default: "" }  
})

export const User = mongoose.model("User", UserSchema);

