import express from "express";
import { dashboard } from "../controller/dashboard.js";

const dashboardRoute = express.Router();

dashboardRoute.get("/dashboard", dashboard);

export default dashboardRoute;
