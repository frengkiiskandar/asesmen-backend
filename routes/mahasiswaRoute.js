import express from "express";
import {getMahasiswa} from "../controller/mahasiswa.js";
import { getHasilAsesmen, detailHasilAsesmen } from "../controller/hasilAsesmen.js";

const mahasiswaRoute = express.Router();

mahasiswaRoute.get("/mahasiswa", getMahasiswa);
mahasiswaRoute.get("/hasilasesmen", getHasilAsesmen);
mahasiswaRoute.get("/detailhasilasesmen/:id", detailHasilAsesmen);

export default mahasiswaRoute;