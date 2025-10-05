import { Shirt, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface ClothingItem {
  id: string;
  name: string;
  category: "top" | "bottom" | "shoes" | "accessories" | "outerwear";
  tags: string[];
  imageUrl?: string;
}

interface WardrobeItemProps {
  item: ClothingItem;
  onRemove?: (id: string) => void;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
}

const categoryLabels = {
  top: "Parte Superior",
  bottom: "Parte Inferior",
  shoes: "Calçados",
  accessories: "Acessórios",
  outerwear: "Casacos",
};

export function WardrobeItem({ 
  item, 
  onRemove, 
  selectable = false,
  selected = false,
  onSelect
}: WardrobeItemProps) {
  const handleClick = () => {
    if (selectable && onSelect) {
      onSelect(item.id);
    }
  };

  return (
    <Card 
      className={`overflow-hidden hover-elevate transition-all duration-300 hover:shadow-lg ${
        selectable ? "cursor-pointer" : ""
      } ${selected ? "ring-2 ring-primary shadow-lg" : ""}`}
      onClick={handleClick}
      data-testid={`card-wardrobe-item-${item.id}`}
    >
      <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative">
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="h-full w-full object-cover"
          />
        ) : (
          <Shirt className="h-16 w-16 text-muted-foreground/50" />
        )}
        {onRemove && (
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-6 w-6"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(item.id);
            }}
            data-testid={`button-remove-${item.id}`}
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>
      <div className="p-3 space-y-2">
        <div>
          <h4 className="font-medium text-sm truncate" data-testid={`text-item-name-${item.id}`}>
            {item.name}
          </h4>
          <p className="text-xs text-muted-foreground">
            {categoryLabels[item.category]}
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className="text-xs"
              data-testid={`badge-tag-${tag}`}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
