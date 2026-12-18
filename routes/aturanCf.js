import express from "express";
import { getAturanCf, getAturanCfById,createAturanCf,updateAturanCf,deleteAturanCf} from "../controller/aturanCf.js";

const aturanCf = express.Router();

aturanCf.get("/aturancf", getAturanCf);
aturanCf.get("/aturancf/:id", getAturanCfById);
aturanCf.post("/aturancf", createAturanCf);
aturanCf.patch("/aturancf/:id", updateAturanCf);
aturanCf.delete("/aturancf/:id", deleteAturanCf);

export default aturanCf;
