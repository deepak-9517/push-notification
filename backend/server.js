import express from "express";
import cors from "cors";
import morgan from "morgan";
import helloRoutes from "./routes/helloRoutes.js";
import { globalErrorHandler } from "./middlewares/errorHandler.js";

// import serviceAccount from "./serviceAccountKey.json" assert { type: "json" };

import dotenv from "dotenv";
import admin from "./utils/firebase.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/hello", helloRoutes);
app.use(globalErrorHandler);

app.post("/send-notification", async (req, res) => {
  const { token, title, body } = req.body;

  const message = {
    notification: {
      title: title,
      body: body,
    },
    token: token,
  };

  try {
    const response = await admin.messaging().send(message);
    res.status(200).json({
      success: true,
      message: "Notification sent successfully",
      response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
