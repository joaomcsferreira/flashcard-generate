import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { EmptyWordList } from "./EmptyWordList";
import { WordListItem } from "./WordListItem";

interface WordInputProps {
  words: string[];
  onWordsChange: (words: string[]) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const WordInput = ({ words, onWordsChange, onSubmit, isLoading }: WordInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const addWord = () => {
    const trimmedWord = inputValue.trim().toLowerCase();

    if (!trimmedWord) {
      toast.error({
        title: "Empty word",
        description: "Please enter a word to add.",
      });
      return;
    }

    if (words.includes(trimmedWord)) {
      toast.error({
        title: "Duplicate word",
        description: "This word is already in your list.",
      });
      return;
    }

    onWordsChange([...words, trimmedWord]);
    setInputValue("");
    toast.success({
      title: "Word added",
      description: `"${trimmedWord}" has been added to your list.`,
    });
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      addWord();
    }
  };

  return (
    <div className="space-y-8 w-full max-w-3xl mx-auto px-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          <span className="text-foreground">FLASHCARD</span>
          <span className="text-primary">CREATOR</span>
        </h1>
      </div>

      {/* Progress Card */}
      <Card className="bg-gradient-to-br from-card to-accent p-8 border-2 border-border shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-1">Words Added</h2>
            <p className="text-muted-foreground text-lg">keep building your list</p>
          </div>
          <div className="w-28 h-28 rounded-full bg-primary flex items-center justify-center">
            <span className="text-4xl font-bold text-primary-foreground">{words.length}</span>
          </div>
        </div>
      </Card>

      {/* Input Field */}
      <div className="flex gap-3">
        <Input
          type="text"
          placeholder="write your next word"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 bg-input border-2 border-border text-foreground placeholder:text-muted-foreground h-14 text-lg px-6 rounded-2xl focus-visible:ring-primary"
          disabled={isLoading}
        />
        <Button
          onClick={addWord}
          disabled={isLoading}
          className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground p-0 shadow-[var(--shadow-elevated)]"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Words List */}
      <div className="space-y-3">
        {words.length > 0 ? (
          words.map((word, index) => (
            <WordListItem
              key={index}
              word={word}
              index={index}
              words={words}
              onWordsChange={onWordsChange}
              isLoading={isLoading}
            />
          ))
        ) : (
          <EmptyWordList />
        )}
      </div>

      {/* Generate Button */}
      {words.length > 0 && (
        <div className="flex justify-center pt-4">
          <Button
            onClick={onSubmit}
            disabled={isLoading || words.length === 0}
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg rounded-2xl shadow-[var(--shadow-elevated)]"
          >
            Generate Flashcards
          </Button>
        </div>
      )}
    </div>
  );
};
