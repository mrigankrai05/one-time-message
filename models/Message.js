import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema(
    {
        subject: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        code: {
            type: String,
            required: true,
            unique: true,
        },
        expiresAt: {
            type: Date,
            default: () => Date.now() + 24 * 60 * 60 * 1000,
            index: { expires: "0s" }, // auto delete after 24h
        },
    },
    { timestamps: true }
);

export default mongoose.models.Message ||
    mongoose.model("Message", MessageSchema);