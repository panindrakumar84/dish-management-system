import { useState, useEffect } from "react";
import type { Dish } from "../types/dish";
import { dishAPI, SSE_URL } from "../services/api";

export const useDishes = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial data
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await dishAPI.getAllDishes();
        setDishes(data);
      } catch (err) {
        setError("Failed to fetch dishes");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  // SSE connection
  useEffect(() => {
    const eventSource = new EventSource(SSE_URL);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "connected") {
        console.log("SSE Connected:", data.clientId);
        return;
      }

      // Update dish in state
      setDishes((prevDishes) =>
        prevDishes.map((dish) =>
          dish.id === data.id ? { ...dish, ...data } : dish
        )
      );
    };

    eventSource.onerror = () => {
      console.error("SSE connection error");
    };

    return () => {
      eventSource.close();
    };
  }, []);

  const togglePublish = async (dishId: number) => {
    try {
      await dishAPI.togglePublishStatus(dishId);
    } catch (err) {
      console.error("Failed to toggle status:", err);
    }
  };

  return { dishes, loading, error, togglePublish };
};
