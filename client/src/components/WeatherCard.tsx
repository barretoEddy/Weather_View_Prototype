import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, Sparkles } from "lucide-react";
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
    <Card className="p-6 shadow-lg">
      <div className="space-y-6">
        <div className="pb-4 border-b">
          <h3 className="font-display text-2xl font-semibold">{data.location}</h3>
          <p className="text-sm text-muted-foreground mt-1">{data.date}</p>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-gradient-to-br from-primary/10 to-chart-3/10 p-6">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Temperatura Média</p>
            <p className="font-mono text-5xl font-bold bg-gradient-to-r from-primary to-chart-3 bg-clip-text text-transparent">
              {data.temperature.avg}°C
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Min {data.temperature.min}°C / Max {data.temperature.max}°C
            </p>
          </div>
          <Thermometer className="h-16 w-16 text-primary" />
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold">Condições Climáticas</p>
          {data.conditions.map((condition, index) => {
            const Icon = conditionIcons[condition.type];
            return (
              <div key={index} className="space-y-2 p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-background">
                      <Icon className={`h-5 w-5 ${conditionColors[condition.type]}`} />
                    </div>
                    <span className="text-sm font-medium">{condition.label}</span>
                  </div>
                  <span className="font-mono text-sm font-semibold">
                    {condition.probability}%
                  </span>
                </div>
                <Progress value={condition.probability} className="h-2.5" />
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-gradient-to-br from-chart-2/10 to-chart-2/5 p-4 border border-chart-2/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-background/80">
                <Droplets className="h-5 w-5 text-chart-2" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Umidade</span>
            </div>
            <p className="font-mono text-2xl font-bold">{data.humidity}%</p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-chart-1/10 to-chart-1/5 p-4 border border-chart-1/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg bg-background/80">
                <Wind className="h-5 w-5 text-chart-1" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Vento</span>
            </div>
            <p className="font-mono text-2xl font-bold">{data.windSpeed} km/h</p>
          </div>
        </div>

        <div className="rounded-lg border bg-primary/5 p-4">
          <p className="text-xs text-muted-foreground text-center">
            <Sparkles className="inline h-3 w-3 mr-1" />
            Dados fornecidos por NASA GPM IMERG & ERA5
          </p>
        </div>
      </div>
    </Card>
  );
}
