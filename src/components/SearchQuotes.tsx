"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type SearchQuotesProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchQuotes({ value, onChange }: SearchQuotesProps) {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        type="search"
        placeholder="Search quotes or authors..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 pl-10"
      />
    </div>
  );
}
