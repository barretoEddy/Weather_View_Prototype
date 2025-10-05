import { WeatherCard } from "../WeatherCard";

export default function WeatherCardExample() {
  const mockData = {
    location: "Paris, França",
    date: "15 de Outubro de 2025",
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

  return (
    <div className="p-8 max-w-md">
      <WeatherCard data={mockData} />
    </div>
  );
}
