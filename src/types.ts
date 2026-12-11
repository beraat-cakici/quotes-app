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
}

export interface QuotesProviderProps {
  children: ReactNode;
  userId: string | null;
  roles: UserRole[];
}
