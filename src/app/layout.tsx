import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { QuotesProvider } from "@/context/QuotesContext";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { ReactNode } from "react";
import { auth0 } from "@/lib/auth0";
import { UserRole } from "@/types";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Random Quotes",
  description: "Discover and save your favorite quotes.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = await auth0.getSession();
  const roles = (session?.user["https://randomquotes.app/roles"] ??
    []) as UserRole[];

  console.log(
    "Auth0 roles claim:",
    session?.user["https://randomquotes.app/roles"],
  );
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <QuotesProvider userId={session?.user.sub ?? null} roles={roles}>
            <Navbar />
            {children}
          </QuotesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
