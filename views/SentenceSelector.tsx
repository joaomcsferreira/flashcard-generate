import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2, RefreshCw } from "lucide-react";

interface SentenceSelectorProps {
  word: string;
  sentences: string[] | null;
  totalWords: number;
  selectedCount: number;
  onSelect: (word: string, sentence: string) => void;
  onFetchNew: () => void;
  onReset: () => void;
  isLoading: boolean;
}

export const SentenceSelector = ({
  word,
  sentences,
  totalWords,
  selectedCount,
  onSelect,
  onFetchNew,
  isLoading,
}: SentenceSelectorProps) => {
  const progress = (selectedCount / totalWords) * 100;

  return (
    <div className="space-y-6 w-full max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">
          <span className="text-foreground">Select Your </span>
          <span className="text-primary">Sentences</span>
        </h1>
        <p className="text-muted-foreground text-lg">Choose one example sentence for each word</p>

        <Card className="bg-gradient-to-br from-card to-accent p-6 border-2 border-border shadow-[var(--shadow-card)] max-w-md mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Progress</div>
              <div className="text-lg font-semibold text-foreground">
                {selectedCount} / {totalWords} selected
              </div>
            </div>
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">
                {selectedCount}/{totalWords}
              </span>
            </div>
          </div>
          <Progress value={progress} className="h-2 mt-4" />
        </Card>
      </div>

      <Card className="p-6 bg-gradient-to-br from-card to-accent border-2 border-border shadow-[var(--shadow-card)]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-foreground capitalize">{word}</h3>
          <Button variant="outline" onClick={onFetchNew} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            New Sentences
          </Button>
        </div>
        <div className="space-y-3">
          {isLoading ? (
            <div className="flex justify-center items-center h-40">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            sentences?.map((sentence, index) => {
              const [english, portuguese] = sentence.split("\t");
              return (
                <button
                  key={index}
                  onClick={() => onSelect(word, sentence)}
                  className="w-full text-left p-4 rounded-xl border-2 transition-all border-border bg-input hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-colors border-muted-foreground">
                      {/* The checkmark is removed as we advance immediately */}
                    </div>
                    <div className="flex-1 space-y-2">
                      <p
                        className="text-foreground font-medium"
                        dangerouslySetInnerHTML={{ __html: english }}
                      />
                      <p
                        className="text-muted-foreground text-sm"
                        dangerouslySetInnerHTML={{ __html: portuguese }}
                      />
                    </div>
                  </div>
                </button>
              );
            })
          )}
          {!isLoading && sentences?.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No sentences found for this word.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};
