import { PERMISSIONS, getUserAuthorization } from "@/lib/permissions";
import EditQuoteContent from "@/components/EditQuoteContent";

export default async function EditQuotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const authorization = await getUserAuthorization();
  const { id } = await params;
  const quoteId = Number(id);

  if (!authorization.isAuthenticated) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Login Required</h1>
          <p className="mt-2 text-muted-foreground">
            You need to log in to edit a quote.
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

  if (!authorization.hasPermission(PERMISSIONS.UPDATE_OWN_QUOTES)) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="mt-2 text-muted-foreground">
            You don't have permission to edit quotes.
          </p>
        </div>
      </main>
    );
  }

  if (!Number.isSafeInteger(quoteId) || quoteId <= 0) {
    return <p className="p-8 text-center">Invalid quote ID.</p>;
  }

  return <EditQuoteContent quoteId={quoteId} />;
}
