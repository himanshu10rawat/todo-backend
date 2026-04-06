//External Modules
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

//Local Modules
import todoItemsRouter from "./routes/todoItemsRouter.js";
import errorsRouter from "./routes/errorsRouter.js";

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.use("/api/todo", todoItemsRouter);
app.use(errorsRouter);

const PORT = process.env.PORT || 3000;
const DB_PATH = process.env.MONGO_URI;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Error:", error);
  });

// Global Error Handler (IMPORTANT)
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});
