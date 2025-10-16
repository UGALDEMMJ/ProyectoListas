import mongoose, {Types} from "mongoose";
import { Schema } from "mongoose";

const TitleSchema = new Schema({
    Name: { type: String, required: true },
    Type: { type: String, required: true },
    Genre: [{ type: Types.ObjectId, ref:"Genre", default:null }],
    Description: { type: String, required: true },
    Year: { type: Number, required: true },
    Image: { type: String, default: "" },
    Rating: { type: Number, default: 0 },
    Comments: [{ type: Types.ObjectId, ref:"Comment", default: null }],
    CreatedAt: { type: Date, default: Date.now },

    reactionCount: { type: Map, of: Number, default: {} }
});

export const Title = mongoose.model("Title", TitleSchema);