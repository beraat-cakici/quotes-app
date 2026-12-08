import type { ReactNode } from "react";

type AuthorTextProps = {
  children: ReactNode;
};

export function AuthorText({ children }: AuthorTextProps) {
  return (
    <p className="mt-4 text-right text-sm font-semibold text-muted-foreground">
      {children}
    </p>
  );
}
