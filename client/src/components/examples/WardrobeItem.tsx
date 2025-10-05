import { WardrobeItem } from "../WardrobeItem";

export default function WardrobeItemExample() {
  const mockItem = {
    id: "1",
    name: "Camiseta Branca",
    category: "top" as const,
    tags: ["Casual", "Leve", "Verão"],
  };

  return (
    <div className="p-8 max-w-xs">
      <WardrobeItem item={mockItem} onRemove={() => console.log("Remove clicked")} />
    </div>
  );
}
