import express from "express";
import { annoncesRouter } from "./routes/annonces";

export const app = express();
app.use(express.json());
app.use("/api/annonces", annoncesRouter);
