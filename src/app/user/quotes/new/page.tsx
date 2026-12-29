import { PERMISSIONS, getUserAuthorization } from "@/lib/permissions";
import QuoteForm from "@/components/QuoteForm";

export default async function NewQuotePage() {
  const authorization = await getUserAuthorization();

  if (!authorization.isAuthenticated) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Login Required</h1>
          <p className="mt-2 text-muted-foreground">
            You need to log in to create a quote.
          </p>
          <a
            href="/auth/login"
            className="mt-4 inline-block rounded-md bg-primary px-5 py-2 text-primary-foreground"
          >
            Login
          </a>
        </div>
      </main>
    );
  }

  if (!authorization.hasPermission(PERMISSIONS.CREATE_QUOTES)) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="mt-2 text-muted-foreground">
            You don't have permission to create quotes.
          </p>
        </div>
      </main>
    );
  }

  return <QuoteForm mode="create" />;
}
