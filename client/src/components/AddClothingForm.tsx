import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { ClothingItem } from "./WardrobeItem";

interface AddClothingFormProps {
  onAdd: (item: Omit<ClothingItem, "id">) => void;
}

const categoryOptions = [
  { value: "top", label: "Parte Superior" },
  { value: "bottom", label: "Parte Inferior" },
  { value: "shoes", label: "Calçados" },
  { value: "accessories", label: "Acessórios" },
  { value: "outerwear", label: "Casacos" },
];

const availableTags = [
  "Frio",
  "Quente",
  "Húmido",
  "Ventoso",
  "Casual",
  "Formal",
  "Esportivo",
  "Verão",
  "Inverno",
  "Impermeável",
  "Leve",
  "Pesado",
];

export function AddClothingForm({ onAdd }: AddClothingFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ClothingItem["category"]>("top");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedTags.length === 0) return;

    onAdd({
      name,
      category,
      tags: selectedTags,
    });

    setName("");
    setSelectedTags([]);
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-3 block text-sm font-semibold">Nome da Peça</label>
          <Input
            type="text"
            placeholder="Ex: Camiseta Branca"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-testid="input-clothing-name"
          />
        </div>

        <div>
          <label className="mb-3 block text-sm font-semibold">Categoria</label>
          <Select value={category} onValueChange={(v: any) => setCategory(v)}>
            <SelectTrigger data-testid="select-category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categoryOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-3 block text-sm font-semibold">
            Tags Climáticas
          </label>
          <div className="flex flex-wrap gap-2.5">
            {availableTags.map((tag) => (
              <Badge
                key={tag}
                variant={selectedTags.includes(tag) ? "default" : "outline"}
                className="cursor-pointer hover-elevate active-elevate-2"
                onClick={() => toggleTag(tag)}
                data-testid={`badge-tag-option-${tag}`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={!name || selectedTags.length === 0}
          data-testid="button-add-clothing"
        >
          <Plus className="mr-2 h-4 w-4" />
          Adicionar ao Guarda-Roupa
        </Button>
      </form>
    </div>
  );
}
