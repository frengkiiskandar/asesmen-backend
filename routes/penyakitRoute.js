import express from "express";

const penyRouter = express.Router();

import { createPenyakit, deletePenyakit, getPenyakit, getPenyakitById, updatePenyakit } from "../controller/penyakit.js";

penyRouter.get("/penyakit", getPenyakit);
penyRouter.get("/penyakit/:id", getPenyakitById);
penyRouter.post("/penyakit", createPenyakit);
penyRouter.patch("/penyakit/:id", updatePenyakit);
penyRouter.delete("/penyakit/:id", deletePenyakit);

export default penyRouter;
