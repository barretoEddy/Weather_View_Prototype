import { OutfitSuggestion } from "../OutfitSuggestion";

export default function OutfitSuggestionExample() {
  const mockItems = [
    {
      id: "1",
      name: "Jaqueta Impermeável",
      category: "outerwear" as const,
      tags: ["Frio", "Húmido", "Impermeável"],
    },
    {
      id: "2",
      name: "Calça Jeans",
      category: "bottom" as const,
      tags: ["Casual", "Versátil"],
    },
    {
      id: "3",
      name: "Botas",
      category: "shoes" as const,
      tags: ["Frio", "Húmido"],
    },
  ];

  return (
    <div className="p-8 max-w-2xl">
      <OutfitSuggestion
        items={mockItems}
        reason="Com 65% de probabilidade de chuva e temperatura de 15°C, sugerimos roupas quentes e impermeáveis."
      />
    </div>
  );
}
