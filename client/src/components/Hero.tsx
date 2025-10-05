import { ArrowRight, Cloud, Sparkles, TrendingUp, CloudRain, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-chart-1/5 to-background -z-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 text-primary/10">
        <Sun className="h-32 w-32" />
      </div>
      <div className="absolute bottom-20 left-10 text-chart-2/10">
        <CloudRain className="h-24 w-24" />
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-10">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm shadow-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-medium">Powered by NASA GPM IMERG & ERA5</span>
          </div>

          <div className="space-y-6">
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Inteligência Climatológica{" "}
              <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-1 bg-clip-text text-transparent">
                Pessoal
              </span>
            </h1>

            <p className="text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Traduza décadas de dados históricos da NASA em recomendações
              personalizadas de vestuário. Otimize suas viagens com análises
              climáticas precisas e sugestões de looks inteligentes.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/app">
              <Button size="lg" className="w-full sm:w-auto text-base" data-testid="button-get-started">
                Começar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto text-base" 
              data-testid="button-learn-more"
            >
              Saiba Mais
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-3">
            <Card className="p-6 hover-elevate transition-all duration-300">
              <Cloud className="mx-auto h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Dados NASA</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Análises baseadas em décadas de dados climáticos históricos
              </p>
            </Card>
            <Card className="p-6 hover-elevate transition-all duration-300">
              <Sparkles className="mx-auto h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Sugestões Inteligentes</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Looks personalizados para cada condição climática
              </p>
            </Card>
            <Card className="p-6 hover-elevate transition-all duration-300">
              <TrendingUp className="mx-auto h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">Planejamento Otimizado</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Minimize imprevistos e maximize suas experiências
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
