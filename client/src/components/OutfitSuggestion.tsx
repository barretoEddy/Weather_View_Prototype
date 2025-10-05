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
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold">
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
            <div className="rounded-lg bg-primary/10 p-4">
              <p className="text-sm">
                <span className="font-medium">Análise Climática:</span> {reason}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {items.map((item) => (
                <WardrobeItem key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
