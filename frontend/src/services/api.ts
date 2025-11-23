import axios from "axios";
import type { Dish } from "@/types/dish";

const API_BASE_URL = "http://localhost:5000/api";

export const dishAPI = {
  async getAllDishes(): Promise<Dish[]> {
    const response = await axios.get(`${API_BASE_URL}/dishes`);
    return response.data;
  },

  async togglePublishStatus(dishId: number): Promise<Dish> {
    const response = await axios.patch(`${API_BASE_URL}/dishes/${dishId}`);
    return response.data;
  },
};

export const SSE_URL = "http://localhost:5000/api/sse";
