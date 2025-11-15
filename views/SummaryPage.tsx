import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Download, Edit, FileText, RefreshCcw } from "lucide-react";

interface SummaryPageProps {
  words: string[];
  selectedSentences: { [key: string]: string };
  onEdit: (word: string) => void;
  onReset: () => void;
}

export const SummaryPage = ({ words, selectedSentences, onEdit, onReset }: SummaryPageProps) => {
  const generateCardsFile = () => {
    const header = "#separator:tab\n#html:true\n";

    const cards = words.map((word) => selectedSentences[word]).join("\n");
    const content = header + cards;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cards.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success({
      title: "Success!",
      description: "Your cards.txt file has been downloaded.",
    });

    setTimeout(() => {
      onReset();
    }, 1500);
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-foreground">
          <span className="text-primary">Review</span> Your Selections
        </h1>
        <p className="text-muted-foreground text-lg">
          Here are the sentences you chose. Download the file or start over.
        </p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-card to-accent border-2 border-border shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Selected Flashcards</h2>
        </div>
        <div className="space-y-4">
          {words.map((word, index) => {
            const sentence = selectedSentences[word];
            if (!sentence) return null;

            const [english, portuguese] = sentence.split("\t");
            return (
              <div key={index} className="p-4 rounded-xl border-2 border-border bg-input/80">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold text-foreground capitalize">{word}</p>
                  <Button variant="ghost" size="sm" onClick={() => onEdit(word)}>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </div>

                <div className="pl-4 border-l-2 border-primary/50 space-y-1 ml-1">
                  <p
                    className="text-foreground text-sm"
                    dangerouslySetInnerHTML={{ __html: english }}
                  />
                  <p
                    className="text-muted-foreground text-xs"
                    dangerouslySetInnerHTML={{ __html: portuguese }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="flex justify-center items-center pt-4 gap-4">
        <Button variant="outline" size="lg" onClick={onReset}>
          <RefreshCcw className="w-5 h-5 mr-2" />
          Start Over
        </Button>
        <Button
          onClick={generateCardsFile}
          size="lg"
          className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg rounded-2xl shadow-[var(--shadow-elevated)]"
        >
          <Download className="w-5 h-5 mr-2" />
          Download cards.txt
        </Button>
      </div>
    </div>
  );
};
