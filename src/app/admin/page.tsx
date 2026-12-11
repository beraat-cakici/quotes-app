import { PERMISSIONS, getUserAuthorization } from "@/lib/permissions";

export default async function AdminPage() {
  const authorization = await getUserAuthorization();

  if (!authorization.isAuthenticated) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Login Required</h1>
          <p className="mt-2 text-muted-foreground">
            You need to log in to access the Admin page.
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

  if (!authorization.hasPermission(PERMISSIONS.MANAGE_USERS)) {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="mt-2 text-muted-foreground">
            You don't have permission to access this page.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome to the administration area.
      </p>
    </main>
  );
}
