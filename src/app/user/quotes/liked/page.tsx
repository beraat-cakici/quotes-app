"use client";

import { useEffect, useState } from "react";
import { HeartCrack } from "lucide-react";

import { useQuotes } from "@/context/QuotesContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuoteText } from "@/components/typography/QuoteText";
import { AuthorText } from "@/components/typography/AuthorText";
import { SearchQuotes } from "@/components/SearchQuotes";

export default function LikedQuotes() {
  const { quotes, userId, likeQuote } = useQuotes();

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

  const likedQuotes = userId
    ? quotes.filter((quote) => quote.likedBy.includes(userId))
    : [];

  const filteredQuotes = likedQuotes.filter(
    (quote) =>
      quote.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.author.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  if (!userId) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-10">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <HeartCrack className="size-12 text-muted-foreground" />

          <h1 className="text-2xl font-bold text-foreground">Login Required</h1>

          <p className="text-muted-foreground">
            Please log in to view and manage your liked quotes.
          </p>

          <Button
            onClick={() => {
              window.location.href = "/auth/login";
            }}
          >
            Login
          </Button>
        </div>
      </main>
    );
  }
  return (
    <main className="flex-1 bg-background px-4 py-10">
      <SearchQuotes value={searchQuery} onChange={setSearchQuery} />

      <div className="mx-auto w-full max-w-2xl">
        <h1 className="mb-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          My Liked Quotes
        </h1>

        {searchQuery.trim() === "" ? (
          likedQuotes.length === 0 ? (
            <p className="rounded-lg bg-muted p-6 text-center text-muted-foreground">
              You haven't liked any quotes yet.
            </p>
          ) : (
            <div className="flex flex-col gap-5">
              {likedQuotes.map((quote) => (
                <Card
                  key={quote.id}
                  className="min-h-[clamp(140px,18vh,200px)] shadow-sm"
                >
                  <div className="flex justify-end px-4 pt-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => likeQuote(quote.id)}
                      aria-label={`Unlike quote by ${quote.author}`}
                      className="text-destructive hover:text-destructive/80"
                    >
                      <HeartCrack className="size-5" />
                    </Button>
                  </div>

                  <CardContent className="flex flex-col gap-5">
                    <QuoteText>{quote.quote}</QuoteText>
                    <AuthorText>— {quote.author}</AuthorText>
                  </CardContent>
                </Card>
              ))}
            </div>
          )
        ) : filteredQuotes.length > 0 ? (
          <div className="flex flex-col gap-5">
            {filteredQuotes.map((quote) => (
              <Card key={quote.id} className="shadow-sm">
                <div className="flex justify-end px-4 pt-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => likeQuote(quote.id)}
                    aria-label={`Unlike quote by ${quote.author}`}
                    className="text-destructive hover:text-destructive/80"
                  >
                    <HeartCrack className="size-5" />
                  </Button>
                </div>

                <CardContent className="flex flex-col gap-5">
                  <QuoteText>{quote.quote}</QuoteText>
                  <AuthorText>— {quote.author}</AuthorText>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="rounded-lg bg-muted p-6 text-center text-muted-foreground">
            No quotes found.
          </p>
        )}
      </div>
    </main>
  );
}
