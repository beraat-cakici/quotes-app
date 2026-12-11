"use client";

import { useQuotes } from "@/context/QuotesContext";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, HeartCrack } from "lucide-react";
import { AuthorText } from "@/components/typography/AuthorText";
import { QuoteText } from "@/components/typography/QuoteText";
import { useEffect, useState } from "react";
import { SearchQuotes } from "@/components/SearchQuotes";
import { QuoteId } from "@/types";

export default function Home() {
  const { quotes, likeQuote, userId, handlePrevious, handleNext, index } =
    useQuotes();

  const currentQuote = quotes[index];
  const isLiked = currentQuote.likedBy.includes(userId);

  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    function handleClearSearch() {
      setSearchQuery("");
    }

    window.addEventListener("clear-page-search", handleClearSearch);

    return () => {
      window.removeEventListener("clear-page-search", handleClearSearch);
    };
  }, []);

  const filteredQuotes = quotes.filter(
    (quote) =>
      quote.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.author.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  function handleLike(quoteId: QuoteId) {
    if (!userId) {
      setShowLoginPrompt(true);
      return;
    }

    likeQuote(quoteId);
  }
  if (showLoginPrompt) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-10">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <HeartCrack className="size-12 text-muted-foreground" />

          <h1 className="text-2xl font-bold text-foreground">Login Required</h1>

          <p className="text-muted-foreground">
            Please log in to like and save your favorite quotes.
          </p>

          <Button
            onClick={() => {
              window.location.href = "/auth/login";
            }}
          >
            Login
          </Button>

          <Button variant="outline" onClick={() => setShowLoginPrompt(false)}>
            Go Back
          </Button>
        </div>
      </main>
    );
  }
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-8 sm:py-12">
      <div className="flex w-full max-w-2xl flex-col gap-6">
        <SearchQuotes value={searchQuery} onChange={setSearchQuery} />
        {searchQuery.trim() === "" ? (
          <Card className="w-full max-w-2xl shadow-lg">
            <CardContent className="flex flex-col gap-6 sm:gap-8">
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="icon-lg"
                  onClick={() => {
                    handleLike(currentQuote.id);
                  }}
                  aria-label={isLiked ? "Unlike quote" : "Like quote"}
                  aria-pressed={isLiked}
                  className={
                    isLiked
                      ? "text-destructive hover:text-destructive/80"
                      : "text-muted-foreground hover:text-destructive"
                  }
                >
                  <Heart className={isLiked ? "fill-current" : ""} />
                </Button>
              </div>

              <div
                className={`flex min-h-[clamp(140px,18vh,200px)] flex-col justify-between rounded-lg p-5 sm:p-6 ${
                  isLiked ? "bg-destructive/10" : "bg-muted"
                }`}
              >
                <QuoteText>{currentQuote.quote}</QuoteText>
                <AuthorText>— {currentQuote.author}</AuthorText>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-between">
              <Button
                variant="secondary"
                size="lg"
                onClick={handlePrevious}
                className="w-full sm:flex-1"
              >
                Previous Quote
              </Button>

              <Button
                variant="default"
                size="lg"
                onClick={handleNext}
                className="w-full sm:flex-1"
              >
                Next Quote
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <div className="flex flex-col gap-5">
            {filteredQuotes.length > 0 ? (
              filteredQuotes.map((quote) => {
                const isLiked = quote.likedBy.includes(userId);

                return (
                  <Card key={quote.id} className="shadow-sm">
                    <div className="flex justify-end px-4 pt-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          handleLike(quote.id);
                        }}
                        aria-label={
                          isLiked
                            ? `Unlike quote by ${quote.author}`
                            : `Like quote by ${quote.author}`
                        }
                        aria-pressed={isLiked}
                        className={
                          isLiked
                            ? "text-destructive hover:text-destructive/80"
                            : "text-muted-foreground hover:text-destructive"
                        }
                      >
                        <Heart className={isLiked ? "fill-current" : ""} />
                      </Button>
                    </div>

                    <CardContent className="flex flex-col gap-5">
                      <QuoteText>{quote.quote}</QuoteText>
                      <AuthorText>— {quote.author}</AuthorText>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <p className="rounded-lg bg-muted p-6 text-center text-muted-foreground">
                No quotes found.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
