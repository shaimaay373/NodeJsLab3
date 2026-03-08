import express from "express";
import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";

import errorHandler from "./middleware/errorHandler.js";

const app = express();

connectDB();

app.use(express.json());

app.use("/users",userRoutes);
app.use("/products",productRoutes);

app.use(errorHandler);

app.listen(3000,()=>{
console.log("server running on port 3000");
});