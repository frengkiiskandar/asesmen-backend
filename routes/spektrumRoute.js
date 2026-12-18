import express from "express";

const spektrumRouter = express.Router();

import { createSpektrum, deleteSpektrum, getSpektrum, getSpektrumById, updateSpektrum } from "../controller/spektrum.js";

spektrumRouter.get("/spektrum", getSpektrum);
spektrumRouter.get("/spektrum/find/keyword", getSpektrum);
spektrumRouter.get("/spektrum/:id", getSpektrumById);
spektrumRouter.post("/spektrum", createSpektrum);
spektrumRouter.patch("/spektrum/:id", updateSpektrum);
spektrumRouter.delete("/spektrum/:id", deleteSpektrum);

export default spektrumRouter;
