"use client";

import { useState, type ReactNode } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

type QuoteTextProps = {
  children: ReactNode;
};

export function QuoteText({ children }: QuoteTextProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(String(children));
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1200);
    } catch (error) {
      console.error("Failed to copy quote:", error);
    }
  }
  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleCopy}
        aria-label={copied ? "Quote copied" : "Copy quote"}
        className="absolute right-0 top-0"
      >
        <Copy className="size-4" />
      </Button>
      <span
        className={`absolute right-10 top-1/2 -translate-y-1/2 rounded-md bg-foreground/90 px-2 py-1 text-xs text-background transition-opacity duration-300 ease-in-out ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        Copied!
      </span>

      <p className="pr-10 text-lg font-medium leading-relaxed text-foreground">
        {children}
      </p>
    </div>
  );
}
