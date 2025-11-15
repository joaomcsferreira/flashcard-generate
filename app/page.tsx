import { FlashcardGenerator } from "@/views/FlashcardGenerator";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-card to-accent py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <FlashcardGenerator />
      </div>
    </div>
  );
};

export default Index;
