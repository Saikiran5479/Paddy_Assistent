import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import farmerRoutes from "./routes/farmerRoutes.js";

dotenv.config();
connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes);
app.use("/api/farmers", farmerRoutes);

app.use("/api/", (req, res) => {
    res.send("API is running...")
})

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})