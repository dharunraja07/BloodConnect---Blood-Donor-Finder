import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRouter from "./routes/auth.js";
import donorRouter from "./routes/donorRoutes.js";
import requestRouter from "./routes/requestRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bloodconnect";

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    application: "BloodConnect",
    status: "running",
    database: mongoose.connection.name
  });
});

app.use("/api/auth", authRouter);
app.use("/api/donors", donorRouter);
app.use("/api/requests", requestRouter);

app.get("/", (req, res) => {
  res.json({ name: "BloodConnect API", status: "running" });
});

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected:", mongoose.connection.name);
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
  });
