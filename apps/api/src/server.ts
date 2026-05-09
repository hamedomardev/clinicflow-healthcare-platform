import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { errorHandler, notFoundHandler } from "./middleware/error";
import { apiRouter } from "./routes";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

const allowedOrigins = [
  process.env.WEB_CLIENT_URL || "http://localhost:3000",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:5173"
];

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        origin.startsWith("http://localhost:") ||
        origin.startsWith("http://127.0.0.1:")
      ) {
        return callback(null, true);
      }

      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`ClinicFlow API running on http://localhost:${port}`);
});
