import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true,"product name required"]
    },
    price: {
        type: Number,
        required: true,
        min: 1
    }
},
{timestamps:true}
);

export default mongoose.model("Product", productSchema);