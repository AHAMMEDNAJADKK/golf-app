import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import scoreRoutes from "./routes/scoreRoutes.js"
import drawRoutes from "./routes/drawRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/scores",scoreRoutes);
app.use("/api/draw",drawRoutes)
app.use("/api/admin",adminRoutes)

app.get("/", (req, res) => {
  res.send("API is running...");
});

// DB CONNECT
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));