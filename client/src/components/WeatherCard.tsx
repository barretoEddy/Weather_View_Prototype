import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface WeatherCondition {
  type: "sunny" | "rainy" | "cloudy" | "windy";
  label: string;
  probability: number;
}

interface WeatherData {
  location: string;
  date: string;
  temperature: {
    min: number;
    max: number;
    avg: number;
  };
  conditions: WeatherCondition[];
  humidity: number;
  windSpeed: number;
}

interface WeatherCardProps {
  data: WeatherData;
}

const conditionIcons = {
  sunny: Sun,
  rainy: CloudRain,
  cloudy: Cloud,
  windy: Wind,
};

const conditionColors = {
  sunny: "text-chart-3",
  rainy: "text-chart-2",
  cloudy: "text-muted-foreground",
  windy: "text-chart-1",
};

export function WeatherCard({ data }: WeatherCardProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="font-display text-2xl font-semibold">{data.location}</h3>
          <p className="text-sm text-muted-foreground">{data.date}</p>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-accent p-4">
          <div>
            <p className="text-sm text-muted-foreground">Temperatura</p>
            <p className="font-mono text-3xl font-semibold">
              {data.temperature.avg}°C
            </p>
            <p className="text-xs text-muted-foreground">
              Min {data.temperature.min}°C / Max {data.temperature.max}°C
            </p>
          </div>
          <Thermometer className="h-12 w-12 text-primary" />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium">Condições Climáticas</p>
          {data.conditions.map((condition, index) => {
            const Icon = conditionIcons[condition.type];
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${conditionColors[condition.type]}`} />
                    <span className="text-sm">{condition.label}</span>
                  </div>
                  <span className="font-mono text-sm font-medium">
                    {condition.probability}%
                  </span>
                </div>
                <Progress value={condition.probability} className="h-2" />
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-muted p-3">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-chart-2" />
              <span className="text-xs text-muted-foreground">Umidade</span>
            </div>
            <p className="mt-1 font-mono text-xl font-semibold">{data.humidity}%</p>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <div className="flex items-center gap-2">
              <Wind className="h-4 w-4 text-chart-1" />
              <span className="text-xs text-muted-foreground">Vento</span>
            </div>
            <p className="mt-1 font-mono text-xl font-semibold">{data.windSpeed} km/h</p>
          </div>
        </div>

        <div className="rounded-lg bg-primary/10 p-3">
          <p className="text-xs text-muted-foreground">
            Dados fornecidos por NASA GPM IMERG & ERA5
          </p>
        </div>
      </div>
    </Card>
  );
}
