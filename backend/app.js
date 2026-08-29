import express from "express";
import cors from "cors";

import { router } from "./src/routes/index.routes.js";
import { ENV } from "./src/config/app.config.js";
import { errorMiddleware } from "./src/middlewares/errorMiddleware.js";
import cookieParser from "cookie-parser";

const app = express();

const PORT = ENV.PORT;
const corsOptions = {
  origin: ENV.ALLOWED_ORIGIN.split(",").map((origin) => origin.trim()),
  credentials: true,
  methods: ["GET", "POST", "PUT","DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
res.status(200).json({
success: true,
message: "Task management system backend is working",
timestamp: new Date().toISOString()
});
});

app.use("/api", router);

app.use(errorMiddleware);

app.listen(PORT, () => {
console.log(`Server running on port: ${PORT}`);
});
