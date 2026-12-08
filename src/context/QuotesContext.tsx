"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { quotes as initialQuotes } from "@/quotes";
import type { Quote, QuoteId } from "@/types";

const QuotesContext = createContext<QuotesContextValue | undefined>(undefined);

const userId = "user-123";
const STORAGE_KEY = "likedQuoteIds";

interface QuotesContextValue {
  quotes: Quote[];
  userId: string;
  index: number;
  likeQuote: (quoteId: QuoteId) => void;
  handlePrevious: () => void;
  handleNext: () => void;
}

interface QuotesProviderProps {
  children: ReactNode;
}

export function QuotesProvider({ children }: QuotesProviderProps) {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [index, setIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedQuoteIds = localStorage.getItem(STORAGE_KEY);

      if (savedQuoteIds) {
        const likedQuoteIds: QuoteId[] = JSON.parse(savedQuoteIds);

        setQuotes((currentQuotes) =>
          currentQuotes.map((quote) => ({
            ...quote,
            likedBy: likedQuoteIds.includes(quote.id) ? [userId] : [],
          })),
        );
      }
    } catch (error) {
      console.error("Failed to load liked quotes:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const likedQuoteIds = quotes
      .filter((quote) => quote.likedBy.includes(userId))
      .map((quote) => quote.id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedQuoteIds));
  }, [quotes, isLoaded]);

  function likeQuote(quoteId: QuoteId) {
    setQuotes((previousQuotes) =>
      previousQuotes.map((quote) => {
        if (quote.id === quoteId) {
          const alreadyLiked = quote.likedBy.includes(userId);

          return {
            ...quote,
            likedBy: alreadyLiked
              ? quote.likedBy.filter((id) => id !== userId)
              : [...quote.likedBy, userId],
          };
        }

        return quote;
      }),
    );
  }

  function handlePrevious() {
    setIndex((currentIndex) =>
      currentIndex === 0 ? initialQuotes.length - 1 : currentIndex - 1,
    );
  }

  function handleNext() {
    setIndex((currentIndex) =>
      currentIndex === initialQuotes.length - 1 ? 0 : currentIndex + 1,
    );
  }

  return (
    <QuotesContext.Provider
      value={{
        quotes,
        userId,
        index,
        likeQuote,
        handlePrevious,
        handleNext,
      }}
    >
      {children}
    </QuotesContext.Provider>
  );
}

export function useQuotes() {
  const context = useContext(QuotesContext);

  if (!context) {
    throw new Error("useQuotes must be used within a QuotesProvider");
  }

  return context;
}
