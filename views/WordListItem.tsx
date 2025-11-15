import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Check, Edit2, Trash2, X } from "lucide-react";
import { useState } from "react";

interface WordListItemProps {
  word: string;
  index: number;
  words: string[];
  onWordsChange: (words: string[]) => void;
  isLoading: boolean;
}

export const WordListItem = ({
  word,
  index,
  words,
  onWordsChange,
  isLoading,
}: WordListItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(word);

  const removeWord = () => {
    onWordsChange(words.filter((_, i) => i !== index));
    toast.info({
      title: "Word removed",
      description: `"${word}" has been removed from your list.`,
    });
  };

  const startEditing = () => {
    setIsEditing(true);
    setEditValue(word);
  };

  const cancelEditing = () => {
    setIsEditing(false);
  };

  const saveEdit = () => {
    const trimmedWord = editValue.trim().toLowerCase();

    if (!trimmedWord) {
      toast.error({ title: "Empty word", description: "Word cannot be empty." });
      return;
    }

    if (words.includes(trimmedWord) && words[index] !== trimmedWord) {
      toast.error({ title: "Duplicate word", description: "This word is already in your list." });
      return;
    }

    const newWords = [...words];
    newWords[index] = trimmedWord;
    onWordsChange(newWords);
    setIsEditing(false);
    toast.success({
      title: "Word updated",
      description: `Word has been updated to "${trimmedWord}".`,
    });
  };

  const handleEditKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") saveEdit();
    else if (e.key === "Escape") cancelEditing();
  };

  return (
    <Card className="bg-gradient-to-br from-card to-accent border-2 border-border p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
      <div className="flex items-center gap-4">
        {isEditing ? (
          <>
            <Input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleEditKeyPress}
              className="flex-1 bg-input border-2 border-primary text-foreground h-10 px-4 rounded-lg"
              autoFocus
            />
            <button
              onClick={saveEdit}
              className="text-secondary hover:text-secondary/80 transition-colors p-2"
              title="Save"
            >
              <Check className="w-5 h-5" />
            </button>
            <button
              onClick={cancelEditing}
              className="text-muted-foreground hover:text-foreground transition-colors p-2"
              title="Cancel"
            >
              <X className="w-5 h-5" />
            </button>
          </>
        ) : (
          <>
            <div className="w-6 h-6 rounded-full border-2 border-primary flex-shrink-0" />
            <span className="flex-1 text-lg font-medium text-foreground">{word}</span>
            <button
              onClick={startEditing}
              disabled={isLoading}
              className="text-muted-foreground hover:text-foreground transition-colors p-2"
              title="Edit"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button
              onClick={removeWord}
              disabled={isLoading}
              className="text-muted-foreground hover:text-destructive transition-colors p-2"
              title="Delete"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </Card>
  );
};
