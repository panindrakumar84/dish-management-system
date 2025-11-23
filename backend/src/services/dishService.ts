import { Dish, dishRepository } from "@/repositories/dishRepository";

export const dishService = {
  async getAllDishes(): Promise<Dish[]> {
    return await dishRepository.getAllDishes();
  },

  async updateDishPublishStatus(dishId: number): Promise<Dish | null> {
    return await dishRepository.updatePublishStatus(dishId);
  },
};
