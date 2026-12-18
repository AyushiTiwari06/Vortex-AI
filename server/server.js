import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";

import aiRouter from "./routes/aiRoute.js";
import userRouter from "./routes/userRoute.js";
import connectCloudinary from "./configs/cloudinary.js";
import { auth } from "./middlewares/auth.js";

const app = express();

await connectCloudinary();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use(
  clerkMiddleware({
    secretKey: process.env.CLERK_SECRET_KEY,
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
  })
);

app.get("/", (req, res) => {
  res.send("server is running");
});

// Authentication applied once to each router
app.use("/api/ai", auth, aiRouter);
app.use("/api/user", auth, userRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("The Server is running on port", PORT);
});
