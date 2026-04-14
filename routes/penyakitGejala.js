import express from "express";
import {
  createPenyakitGejala,
  deletePenyakitGejala,
  getPenyakitGejala,
  getPenyakitGejalaById,
  updatePenyakitGejala,
} from "../controller/penyakitGejala.js";

const penyakitGejalaRouter = express.Router();

penyakitGejalaRouter.get("/penyakitGejala", getPenyakitGejala);
penyakitGejalaRouter.get("/penyakitGejala/:id", getPenyakitGejalaById);
penyakitGejalaRouter.post("/penyakitGejala", createPenyakitGejala);
penyakitGejalaRouter.patch("/penyakitGejala/:id", updatePenyakitGejala);
penyakitGejalaRouter.delete("/penyakitGejala/:id", deletePenyakitGejala);

export default penyakitGejalaRouter;
