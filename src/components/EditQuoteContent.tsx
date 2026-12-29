"use client";

import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { useQuotes } from "@/context/QuotesContext";
import type { QuoteId } from "@/types";

interface EditQuoteContentProps {
  quoteId: QuoteId;
}

export default function EditQuoteContent({ quoteId }: EditQuoteContentProps) {
  const { quotes, userId } = useQuotes();

  const quote = quotes.find((item) => item.id === quoteId);

  if (!quote) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-10">
        <h1 className="text-2xl font-bold">Quote Not Found</h1>
        <p className="text-muted-foreground">
          This quote doesn't exist or is no longer available.
        </p>
        <Link href="/user/quotes/created" className="text-primary underline">
          Back to My Quotes
        </Link>
      </main>
    );
  }

  if (quote.createdBy !== userId) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-10">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">
          You can only edit quotes that you created.
        </p>
        <Link href="/user/quotes/created" className="text-primary underline">
          Back to My Quotes
        </Link>
      </main>
    );
  }

  return (
    <QuoteForm
      mode="edit"
      quoteId={quote.id}
      initialQuote={{
        quote: quote.quote,
        author: quote.author,
      }}
    />
  );
}
