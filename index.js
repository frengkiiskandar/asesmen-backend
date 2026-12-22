import express from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import cookieParser from "cookie-parser";

// import models
import User from "./models/userModel.js";
import SpektrumModel from "./models/spektrumModel.js";
import Gejala from "./models/gejalaModel.js";
import AturanCf from "./models/aturanCf.js";
import Mahasiswa from "./models/mahasiswaModel.js";
import HasilAsesmen from "./models/hasilAsesmenModel.js";
import DetailHasilAsesmen from "./models/detailHasilAsesmenModel.js";

import db from "./config/database.js";

// router
import userRouter from "./routes/userRoute.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import spektrumRouter from "./routes/spektrumRoute.js";
import gejalaRoute from "./routes/gejalaRoute.js";
import aturanCf from "./routes/aturanCf.js";
import mahasiswaRoute from "./routes/mahasiswaRoute.js";
import diagnosaRouter from "./routes/diagnosaRoute.js";

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Router
app.use(userRouter);
app.use(dashboardRoute);
app.use(spektrumRouter);
app.use(gejalaRoute);
app.use(aturanCf);
app.use(mahasiswaRoute);
app.use(diagnosaRouter);

// Start server
const startServer = async () => {
  try {
    await db.authenticate();
    console.log("Database connected!");

    // Aktifkan jika ingin sinkronisasi model otomatis
    // await db.sync({ alter: true });

    app.listen(port, () => {
      console.log(`Server running at port ${port}`);
    });
  } catch (error) {
    console.error("Database error:", error);
  }
};

startServer();
