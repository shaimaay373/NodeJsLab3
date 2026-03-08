import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, "name is required"],
        minlength: 3
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true,
        match: [/^\S+@\S+\.\S+$/, "invalid email"]
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    }
},
{ timestamps: true }
);

export default mongoose.model("User", userSchema);