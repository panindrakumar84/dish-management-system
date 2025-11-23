import { Router } from "express";
import { sseController } from "../controllers/sseController";

const router = Router();

router.get("/sse", sseController.handleSSE);

export default router;
