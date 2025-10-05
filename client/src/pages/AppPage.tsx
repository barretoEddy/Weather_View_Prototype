import { useState } from "react";
import { Header } from "@/components/Header";
import { DestinationSearch } from "@/components/DestinationSearch";
import { WeatherCard } from "@/components/WeatherCard";
import { WardrobeItem, type ClothingItem } from "@/components/WardrobeItem";
import { AddClothingForm } from "@/components/AddClothingForm";
import { OutfitSuggestion } from "@/components/OutfitSuggestion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function AppPage() {
  const [wardrobeItems, setWardrobeItems] = useState<ClothingItem[]>([
    {
      id: "1",
      name: "Jaqueta Impermeável",
      category: "outerwear",
      tags: ["Frio", "Húmido", "Impermeável"],
    },
    {
      id: "2",
      name: "Camiseta Básica",
      category: "top",
      tags: ["Casual", "Leve", "Verão"],
    },
    {
      id: "3",
      name: "Calça Jeans",
      category: "bottom",
      tags: ["Casual", "Versátil"],
    },
  ]);

  const [weatherData, setWeatherData] = useState<any>(null);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAddClothing = (item: Omit<ClothingItem, "id">) => {
    const newItem: ClothingItem = {
      ...item,
      id: Date.now().toString(),
    };
    setWardrobeItems([...wardrobeItems, newItem]);
    setDialogOpen(false);
    console.log("Item adicionado:", newItem);
  };

  const handleRemoveClothing = (id: string) => {
    setWardrobeItems(wardrobeItems.filter((item) => item.id !== id));
    console.log("Item removido:", id);
  };

  const handleSearch = (destination: string, date: Date) => {
    const mockWeatherData = {
      location: destination,
      date: date.toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      temperature: {
        min: 12,
        max: 18,
        avg: 15,
      },
      conditions: [
        { type: "rainy" as const, label: "Chuva", probability: 65 },
        { type: "cloudy" as const, label: "Nublado", probability: 80 },
        { type: "windy" as const, label: "Ventoso", probability: 40 },
      ],
      humidity: 72,
      windSpeed: 18,
    };
    setWeatherData(mockWeatherData);
    setShowSuggestion(true);
    console.log("Busca realizada:", destination, date);
  };

  const suggestedOutfit = wardrobeItems.filter((item) =>
    item.tags.some((tag) => ["Frio", "Húmido", "Impermeável"].includes(tag))
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            WeatherView
          </h1>
          <p className="mt-2 text-muted-foreground">
            Planeje sua viagem com inteligência climática
          </p>
        </div>

        <Tabs defaultValue="search" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="search" data-testid="tab-search">
              Análise Climática
            </TabsTrigger>
            <TabsTrigger value="wardrobe" data-testid="tab-wardrobe">
              Guarda-Roupa Digital
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <DestinationSearch onSearch={handleSearch} />
              {weatherData && <WeatherCard data={weatherData} />}
            </div>

            {showSuggestion && (
              <OutfitSuggestion
                items={suggestedOutfit.slice(0, 3)}
                reason="Com 65% de probabilidade de chuva e temperatura de 15°C, sugerimos roupas quentes e impermeáveis."
              />
            )}
          </TabsContent>

          <TabsContent value="wardrobe" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-2xl font-semibold">
                Meu Guarda-Roupa
              </h2>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="button-add-item">
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Peça
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Adicionar Nova Peça</DialogTitle>
                    <DialogDescription>
                      Cadastre uma peça de roupa no seu guarda-roupa digital
                    </DialogDescription>
                  </DialogHeader>
                  <AddClothingForm onAdd={handleAddClothing} />
                </DialogContent>
              </Dialog>
            </div>

            {wardrobeItems.length === 0 ? (
              <div className="rounded-lg bg-muted p-12 text-center">
                <Sparkles className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-4 font-medium">Nenhuma peça cadastrada</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Adicione peças ao seu guarda-roupa para receber sugestões
                  personalizadas
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {wardrobeItems.map((item) => (
                  <WardrobeItem
                    key={item.id}
                    item={item}
                    onRemove={handleRemoveClothing}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
