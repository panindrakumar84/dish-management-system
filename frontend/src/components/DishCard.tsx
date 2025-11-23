import type { Dish } from "../types/dish";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface DishCardProps {
  dish: Dish;
  onToggle: (dishId: number) => void;
}

export const DishCard = ({ dish, onToggle }: DishCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white">
      <div className="relative">
        <img
          src={dish.image_url}
          alt={dish.name}
          className="w-full h-56 object-cover"
        />
        <div className="absolute top-3 right-3">
          <Badge
            className={`${
              dish.is_published
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gray-500 hover:bg-gray-600"
            } text-white font-semibold`}
          >
            {dish.is_published ? "Published" : "Unpublished"}
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {dish.name}
        </h3>
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <span className="text-sm font-medium text-gray-700">
            Publish Status
          </span>
          <Switch
            checked={dish.is_published}
            onCheckedChange={() => onToggle(dish.id)}
          />
        </div>
      </CardContent>
    </Card>
  );
};
