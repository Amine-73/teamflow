
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

dotenv.config();

const app = express();

app.use(express.json());
app.use(helmet());

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:4173",
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));

app.get("/api/health", (req, res) => {
    res.json({
        message: "Teamflow api is running "
    });
});

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: "Too many requests, please try again later."
});

app.use("/api", limiter);
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

export default app;
