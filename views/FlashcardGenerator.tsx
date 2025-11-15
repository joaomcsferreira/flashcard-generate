"use client";

import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { SentenceSelector } from "./SentenceSelector";
import { SummaryPage } from "./SummaryPage";
import { WordInput } from "./WordInput";

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/generator/get-sentences-options";

type FlowState = "input" | "selecting" | "summary";

export const FlashcardGenerator = () => {
  const [words, setWords] = useState<string[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [sentencesForCurrentWord, setSentencesForCurrentWord] = useState<string[] | null>(null);
  const [selectedSentences, setSelectedSentences] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [flowState, setFlowState] = useState<FlowState>("input");

  useEffect(() => {
    const stored = localStorage.getItem("flashcard-words");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setWords(parsed);
      } catch (error) {
        console.error("Error loading words from storage:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (words.length > 0) {
      localStorage.setItem("flashcard-words", JSON.stringify(words));
    } else {
      localStorage.removeItem("flashcard-words");
    }
  }, [words]);

  const fetchSentencesForWord = async (word: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ word: word }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      setSentencesForCurrentWord(data.sentences || []);
    } catch (error) {
      console.error("Error fetching sentences:", error);
      toast.error({
        title: "Error",
        description: "Failed to generate sentences. Please check your API URL and try again.",
      });

      setFlowState("input");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStart = () => {
    if (words.length === 0) {
      toast.error({
        title: "No words",
        description: "Please add at least one word before starting.",
      });
      return;
    }
    setFlowState("selecting");
    fetchSentencesForWord(words[0]);
  };

  const handleSentenceSelect = (word: string, sentence: string) => {
    const newSelectedSentences = { ...selectedSentences, [word]: sentence };
    setSelectedSentences(newSelectedSentences);

    if (isEditing) {
      setIsEditing(false);
      setFlowState("summary");
    } else {
      const nextIndex = currentWordIndex + 1;
      if (nextIndex < words.length) {
        setCurrentWordIndex(nextIndex);
        fetchSentencesForWord(words[nextIndex]);
      } else {
        setFlowState("summary");
      }
    }
  };

  const handleFetchNewSentences = () => {
    const currentWord = words[currentWordIndex];

    if (currentWord) {
      toast.info({
        title: "Fetching new sentences...",
        description: `Requesting more options for "${currentWord}".`,
      });

      fetchSentencesForWord(currentWord);
    }
  };

  const handleReset = () => {
    setWords([]);
    setSelectedSentences({});
    setSentencesForCurrentWord(null);
    setCurrentWordIndex(0);
    setIsEditing(false);
    setFlowState("input");
    localStorage.removeItem("flashcard-words");
    toast.info({
      title: "Reset",
      description: "Ready to create new flashcards!",
    });
  };

  const handleEdit = (wordToEdit: string) => {
    const wordIndex = words.findIndex((w) => w === wordToEdit);
    if (wordIndex !== -1) {
      setIsEditing(true);
      setCurrentWordIndex(wordIndex);
      setFlowState("selecting");
      fetchSentencesForWord(wordToEdit);
    }
  };

  if (flowState === "summary") {
    return (
      <SummaryPage
        words={words}
        selectedSentences={selectedSentences}
        onEdit={handleEdit}
        onReset={handleReset}
      />
    );
  }

  if (flowState === "selecting") {
    return (
      <SentenceSelector
        word={words[currentWordIndex]}
        sentences={sentencesForCurrentWord}
        totalWords={words.length}
        selectedCount={Object.keys(selectedSentences).length}
        onSelect={handleSentenceSelect}
        onFetchNew={handleFetchNewSentences}
        onReset={handleReset}
        isLoading={isLoading}
      />
    );
  }

  return (
    <WordInput
      words={words}
      onWordsChange={setWords}
      onSubmit={handleStart}
      isLoading={isLoading}
    />
  );
};
