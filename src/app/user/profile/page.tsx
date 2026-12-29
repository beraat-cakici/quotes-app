import Link from "next/link";
import { auth0 } from "@/lib/auth0";
import { UserRound } from "lucide-react";

export default async function ProfilePage() {
  const session = await auth0.getSession();
  const user = session?.user;

  if (!user) {
    return (
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-10">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <UserRound className="size-12 text-muted-foreground" />

          <h1 className="text-2xl font-bold text-foreground">Login Required</h1>

          <p className="text-muted-foreground">
            Please log in to view your profile information.
          </p>

          <Link
            href="/auth/login"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-muted-foreground">
            View your account information.
          </p>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm sm:p-8">
          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row">
            {user.picture ? (
              <img
                src={user.picture}
                alt="Profile picture"
                className="size-20 rounded-full object-cover"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full bg-muted">
                <UserRound className="size-10 text-muted-foreground" />
              </div>
            )}

            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold text-foreground">
                {user.name || "User"}
              </h2>

              <p className="text-sm text-muted-foreground">
                {user.email || "No email available"}
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-1 text-sm font-medium text-muted-foreground">
                Name
              </p>
              <p className="break-words text-foreground">
                {user.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium text-muted-foreground">
                Email
              </p>
              <p className="break-words text-foreground">
                {user.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="mb-1 text-sm font-medium text-muted-foreground">
                Auth0 User ID
              </p>
              <p className="break-all text-sm text-foreground">{user.sub}</p>
            </div>
          </div>

          <div className="mt-8 border-t pt-6">
            <Link
              href="/user/quotes/liked"
              className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              View My Liked Quotes
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
