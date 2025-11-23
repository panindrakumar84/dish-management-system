import { Request, Response } from "express";
import { dishService } from "../services/dishService";

export const dishController = {
  async getAllDishes(req: Request, res: Response): Promise<void> {
    try {
      const dishes = await dishService.getAllDishes();
      res.json(dishes);
    } catch (error) {
      console.error("Error fetching dishes:", error);
      res.status(500).json({ error: "Failed to fetch dishes" });
    }
  },

  async updatePublishStatus(req: Request, res: Response): Promise<void> {
    try {
      const dishId = parseInt(req.params.dishId, 10);

      if (isNaN(dishId)) {
        res.status(400).json({ error: "Invalid dish ID" });
        return;
      }

      const updatedDish = await dishService.updateDishPublishStatus(dishId);

      if (!updatedDish) {
        res.status(404).json({ error: "Dish not found" });
        return;
      }

      res.json(updatedDish);
    } catch (error) {
      console.error("Error updating dish:", error);
      res.status(500).json({ error: "Failed to update dish" });
    }
  },
};
