import { Sparkles, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WardrobeItem, type ClothingItem } from "./WardrobeItem";

interface OutfitSuggestionProps {
  items: ClothingItem[];
  reason: string;
  isPremium?: boolean;
  onUnlock?: () => void;
}

export function OutfitSuggestion({ 
  items, 
  reason, 
  isPremium = false,
  onUnlock 
}: OutfitSuggestionProps) {
  return (
    <Card className="p-6 shadow-lg border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              Sugestão de Look
            </h3>
          </div>
          {isPremium && (
            <Badge variant="default" className="gap-1">
              <Lock className="h-3 w-3" />
              Premium
            </Badge>
          )}
        </div>

        {isPremium ? (
          <div className="rounded-lg bg-muted p-8 text-center space-y-4">
            <Lock className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <p className="font-medium">Recurso Premium</p>
              <p className="text-sm text-muted-foreground mt-1">
                Desbloqueie sugestões ilimitadas e análises climáticas detalhadas
              </p>
            </div>
            <Button onClick={onUnlock} data-testid="button-unlock-premium">
              Desbloquear Agora
            </Button>
          </div>
        ) : (
          <>
            <div className="rounded-xl border bg-card p-5 shadow-sm">
              <p className="text-sm leading-relaxed">
                <span className="font-semibold text-primary">Análise Climática:</span> {reason}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4">Peças Recomendadas</p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {items.map((item) => (
                  <WardrobeItem key={item.id} item={item} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
