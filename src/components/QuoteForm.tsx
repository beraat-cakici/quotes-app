"use client";

import { useState } from "react";

import { useQuotes } from "@/context/QuotesContext";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

import type { InitialQuote, QuoteFormProps, QuoteId } from "@/types";

const MAX_QUOTE_LENGTH = 1000;
const MAX_AUTHOR_LENGTH = 100;

export default function QuoteForm({
  mode,
  quoteId,
  initialQuote,
}: QuoteFormProps) {
  const { addQuote, updateQuote } = useQuotes();

  const [quote, setQuote] = useState(initialQuote?.quote ?? "");
  const [author, setAuthor] = useState(initialQuote?.author ?? "");

  const [errors, setErrors] = useState<{
    quote?: string;
    author?: string;
  }>({});

  const [success, setSuccess] = useState(false);
  //update after mongodb, added quote refreshes itself after reloading page, we needed a direct navigation, fix it after mongodb
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuote = quote.trim();
    const trimmedAuthor = author.trim();

    const newErrors: {
      quote?: string;
      author?: string;
    } = {};

    if (!trimmedQuote) {
      newErrors.quote = "Please enter a quote.";
    } else if (trimmedQuote.length > MAX_QUOTE_LENGTH) {
      newErrors.quote = `The quote cannot exceed ${MAX_QUOTE_LENGTH} characters.`;
    }

    if (!trimmedAuthor) {
      newErrors.author = "Please enter the author's name.";
    } else if (trimmedAuthor.length > MAX_AUTHOR_LENGTH) {
      newErrors.author = `The author's name cannot exceed ${MAX_AUTHOR_LENGTH} characters.`;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const quoteData: InitialQuote = {
      quote: trimmedQuote,
      author: trimmedAuthor,
    };

    if (mode === "create") {
      addQuote(quoteData);
    } else {
      if (quoteId === undefined) {
        return;
      }

      updateQuote(quoteId, quoteData);
    }

    setSuccess(true);
  }

  if (success) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-10">
        <Card className="w-full max-w-lg">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
            <h1 className="text-2xl font-bold text-foreground">
              {mode === "create" ? "Quote Created!" : "Quote Updated!"}
            </h1>

            <p className="text-muted-foreground">
              {mode === "create"
                ? "Your quote has been successfully added."
                : "Your quote has been successfully updated."}
            </p>

            {/*update after mongodb, added quote refreshes itself after reloading page, we needed a direct navigation, fix it after mongodb*/}

            <Button onClick={() => router.push("/user/quotes/created")}>
              View My Quotes
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex flex-1 justify-center bg-background px-4 py-10">
      <div className="w-full max-w-2xl">
        <h1 className="mb-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {mode === "create" ? "Create New Quote" : "Edit Quote"}
        </h1>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <Label htmlFor="quote">Quote</Label>

                <Textarea
                  id="quote"
                  value={quote}
                  onChange={(event) => {
                    setQuote(event.target.value);
                    setErrors((current) => ({
                      ...current,
                      quote: undefined,
                    }));
                  }}
                  maxLength={MAX_QUOTE_LENGTH}
                  rows={5}
                  placeholder="Enter the quote..."
                  aria-invalid={!!errors.quote}
                  aria-describedby={errors.quote ? "quote-error" : undefined}
                />

                <div className="flex justify-between text-sm text-muted-foreground">
                  {errors.quote ? (
                    <p id="quote-error" className="text-destructive">
                      {errors.quote}
                    </p>
                  ) : (
                    <span />
                  )}

                  <span>
                    {quote.length}/{MAX_QUOTE_LENGTH}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="author">Author</Label>

                <Input
                  id="author"
                  type="text"
                  value={author}
                  onChange={(event) => {
                    setAuthor(event.target.value);
                    setErrors((current) => ({
                      ...current,
                      author: undefined,
                    }));
                  }}
                  maxLength={MAX_AUTHOR_LENGTH}
                  placeholder="Enter the author's name..."
                  aria-invalid={!!errors.author}
                  aria-describedby={errors.author ? "author-error" : undefined}
                />

                <div className="flex justify-between text-sm text-muted-foreground">
                  {errors.author ? (
                    <p id="author-error" className="text-destructive">
                      {errors.author}
                    </p>
                  ) : (
                    <span />
                  )}

                  <span>
                    {author.length}/{MAX_AUTHOR_LENGTH}
                  </span>
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit">
                  {mode === "create" ? "Create Quote" : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
