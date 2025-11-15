import { Card } from "@/components/ui/card";
import { BookOpenCheck } from "lucide-react";

export const EmptyWordList = () => {
  return (
    <Card className="bg-gradient-to-br from-card to-accent p-12 border-2 border-dashed border-border shadow-none flex flex-col items-center justify-center text-center transition-all duration-300 ease-in-out">
      <BookOpenCheck className="w-16 h-16 text-primary mb-4" strokeWidth={1.5} />
      <h3 className="text-2xl font-bold text-foreground">Sua lista de palavras está vazia</h3>
      <p className="text-muted-foreground mt-2 max-w-md">
        Comece a adicionar palavras no campo acima para montar sua lista de estudos e gerar os
        flashcards.
      </p>
    </Card>
  );
};
