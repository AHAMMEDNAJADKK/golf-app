import express from "express";
import { runDraw,simulateDraw,publishDraw,getDraws } from "../controllers/drawController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/run", runDraw,protect);
router.post("/publish/:id",publishDraw,protect);

router.get("/simulate",simulateDraw);
router.get("/", getDraws);



export default router;