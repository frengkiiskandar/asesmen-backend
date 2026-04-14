import express from "express";
import dotenv from "dotenv";
dotenv.config();

import cors from 'cors'
import cookieParser from "cookie-parser";

// import models
import User from "./models/userModel.js";
import Penyakit from "./models/penyakitModel.js";
import Gejala from "./models/gejalaModel.js";
import PenyakitGejala from "./models/penyakitGejalaModel.js";

import db from "./config/database.js";

// router
import router from "./routes/userRoute.js";
import penyRouter from "./routes/penyakitRoute.js";
import gejalaRoute from "./routes/gejalaRoute.js";
import penyakitGejalaRouter from "./routes/penyakitGejala.js";
import diagnosaRouter from "./routes/diagnosaRoute.js";

// (async()=>{
//     await db.sync({alter:true})
// })()

const app = express();
app.use(cors({
    origin : 'http://localhost:5173',
    credentials : true
}))

app.use(cookieParser());
app.use(express.json());
app.use(router);
app.use(penyRouter);
app.use(gejalaRoute);
app.use(penyakitGejalaRouter);
app.use(diagnosaRouter);


const port = process.env.PORT;
app.listen(port, () => console.log(`server running at port ${port}`));
