import { pool } from "@/config/database";

export interface Dish {
  id: number;
  name: string;
  image: string;
  is_published: boolean;
  created_at: Date;
  updated_at: Date;
}

export const dishRepository = {
  async getAllDishes(): Promise<Dish[]> {
    const result = await pool.query("SELECT * FROM dishes ORDER BY id");
    return result.rows;
  },

  async updatePublishStatus(dishId: number): Promise<Dish | null> {
    const result = await pool.query(
      `UPDATE dishes
            SET is_published = NOT is_published
            WHERE id = $1
            RETURNING *`,
      [dishId]
    );
    return result.rows[0] || null;
  },
};
