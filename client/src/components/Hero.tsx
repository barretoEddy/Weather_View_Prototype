import { ArrowRight, Cloud, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-medium">Powered by NASA GPM IMERG & ERA5</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Inteligência Climatológica{" "}
            <span className="text-primary">Pessoal</span>
          </h1>

          <p className="text-lg text-muted-foreground sm:text-xl">
            Traduza décadas de dados históricos da NASA em recomendações
            personalizadas de vestuário. Otimize suas viagens com análises
            climáticas precisas e sugestões de looks inteligentes.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/app">
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-get-started">
                Começar Agora
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto backdrop-blur-sm" 
              data-testid="button-learn-more"
            >
              Saiba Mais
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-8 pt-8 sm:grid-cols-3">
            <div className="space-y-2">
              <Cloud className="mx-auto h-8 w-8 text-primary" />
              <h3 className="font-semibold">Dados NASA</h3>
              <p className="text-sm text-muted-foreground">
                Análises baseadas em décadas de dados climáticos históricos
              </p>
            </div>
            <div className="space-y-2">
              <Sparkles className="mx-auto h-8 w-8 text-primary" />
              <h3 className="font-semibold">Sugestões Inteligentes</h3>
              <p className="text-sm text-muted-foreground">
                Looks personalizados para cada condição climática
              </p>
            </div>
            <div className="space-y-2">
              <TrendingUp className="mx-auto h-8 w-8 text-primary" />
              <h3 className="font-semibold">Planejamento Otimizado</h3>
              <p className="text-sm text-muted-foreground">
                Minimize imprevistos e maximize suas experiências
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
