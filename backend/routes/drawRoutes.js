import express from "express";
import { runDraw,simulateDraw,publishDraw } from "../controllers/drawController.js";

const router = express.Router();

router.post("/run", runDraw);
router.get("/simulate",simulateDraw);
router.post("/publish/:id",publishDraw);

export default router;