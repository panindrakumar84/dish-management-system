import { dishController } from "@/controllers/dishController";
import { Router } from "express";

const router = Router();

router.get("/dishes", dishController.getAllDishes);
router.patch("/dishes/:dishId", dishController.updatePublishStatus);

export default router;
