import { useState } from "react";
import { Search, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DestinationSearchProps {
  onSearch?: (destination: string, date: Date) => void;
}

export function DestinationSearch({ onSearch }: DestinationSearchProps) {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState<Date>();

  const handleSearch = () => {
    if (destination && date) {
      console.log("Buscar análise climática:", destination, date);
      onSearch?.(destination, date);
    }
  };

  return (
    <Card className="p-6 shadow-lg">
      <div className="space-y-6">
        <div>
          <h3 className="font-display text-xl font-semibold mb-6">
            Planeje sua Viagem
          </h3>
        </div>
        <div>
          <label className="mb-3 block text-sm font-semibold">
            Para onde você vai?
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Ex: Paris, França"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="pl-10"
              data-testid="input-destination"
            />
          </div>
        </div>

        <div>
          <label className="mb-3 block text-sm font-semibold">
            Quando?
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
                data-testid="button-date-picker"
              >
                <Calendar className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP", { locale: ptBR }) : "Selecione a data"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <Button
          onClick={handleSearch}
          disabled={!destination || !date}
          className="w-full"
          data-testid="button-search"
        >
          <Search className="mr-2 h-4 w-4" />
          Analisar Clima
        </Button>
      </div>
    </Card>
  );
}
