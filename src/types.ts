import { ReactNode } from "react";

export type ID = string | number;

export type UserId = ID;
export type QuoteId = ID;
export type UserRole = "User" | "Editor" | "Admin";

export interface InitialQuote {
  quote: string;
  author: string;
}

export interface Quote extends InitialQuote {
  id: QuoteId;
  likedBy: UserId[];
  createdBy: UserId | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
}

export interface User {
  userId: UserId;
  likedQuotes: QuoteId[];
}

export interface QuotesContextValue {
  quotes: Quote[];
  userId: UserId | null;
  roles: UserRole[];
  index: number;
  likeQuote: (quoteId: QuoteId) => void;
  handlePrevious: () => void;
  handleNext: () => void;
  addQuote: (quote: InitialQuote) => void;
  updateQuote: (quoteId: QuoteId, quote: InitialQuote) => void;
}

export interface QuotesProviderProps {
  children: ReactNode;
  userId: string | null;
  roles: UserRole[];
}

export interface QuoteFormProps {
  mode: "create" | "edit";
  quoteId?: QuoteId;
  initialQuote?: InitialQuote;
}
