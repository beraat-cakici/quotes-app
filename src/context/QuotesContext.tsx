"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { quotes as initialQuotes } from "@/quotes";
import type {
  Quote,
  QuoteId,
  QuotesContextValue,
  QuotesProviderProps,
  InitialQuote,
} from "@/types";

const QuotesContext = createContext<QuotesContextValue | undefined>(undefined);

export function QuotesProvider({
  children,
  userId,
  roles,
}: QuotesProviderProps) {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [index, setIndex] = useState(0);

  const [loadedUserId, setLoadedUserId] = useState<string | null | undefined>(
    undefined,
  );

  const STORAGE_KEY = userId ? `likedQuoteIds:${userId}` : null;

  useEffect(() => {
    if (!userId) {
      setQuotes((currentQuotes) =>
        currentQuotes.map((quote) => ({
          ...quote,
          likedBy: [],
        })),
      );

      setLoadedUserId(null);
      return;
    }

    if (!STORAGE_KEY) return;

    try {
      const savedQuoteIds = localStorage.getItem(STORAGE_KEY);

      const likedQuoteIds: QuoteId[] = savedQuoteIds
        ? JSON.parse(savedQuoteIds)
        : [];

      setQuotes((currentQuotes) =>
        currentQuotes.map((quote) => ({
          ...quote,
          likedBy: likedQuoteIds.includes(quote.id) ? [userId] : [],
        })),
      );
    } catch (error) {
      console.error("Failed to load liked quotes:", error);

      setQuotes((currentQuotes) =>
        currentQuotes.map((quote) => ({
          ...quote,
          likedBy: [],
        })),
      );
    } finally {
      setLoadedUserId(userId);
    }
  }, [userId, STORAGE_KEY]);

  useEffect(() => {
    if (!userId || loadedUserId !== userId || !STORAGE_KEY) return;

    const likedQuoteIds = quotes
      .filter((quote) => quote.likedBy.includes(userId))
      .map((quote) => quote.id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedQuoteIds));
  }, [quotes, userId, loadedUserId, STORAGE_KEY]);

  function likeQuote(quoteId: QuoteId) {
    if (!userId) return;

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

  //fix the quote id calculation after mongodb implementation
  //fix the pending-approved-rejected status after mongodb
  function addQuote(newQuote: InitialQuote) {
    if (!userId) return;

    setQuotes((previousQuotes) => {
      const nextId =
        Math.max(0, ...previousQuotes.map((quote) => Number(quote.id))) + 1;

      const timestamp = new Date().toISOString();

      const quote: Quote = {
        ...newQuote,
        id: nextId,
        likedBy: [],
        createdBy: userId,
        status: "approved",
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      return [...previousQuotes, quote];
    });
  }

  function updateQuote(quoteId: QuoteId, updatedQuote: InitialQuote) {
    if (!userId) return;

    setQuotes((previousQuotes) =>
      previousQuotes.map((quote) => {
        if (quote.id !== quoteId || quote.createdBy !== userId) {
          return quote;
        }

        return {
          ...quote,
          ...updatedQuote,
          updatedAt: new Date().toISOString(),
        };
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
        roles,
        likeQuote,
        handlePrevious,
        handleNext,
        addQuote,
        updateQuote,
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
