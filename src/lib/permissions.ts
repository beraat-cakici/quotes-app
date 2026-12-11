import "server-only";
import type { UserRole } from "@/types";
import { auth0 } from "@/lib/auth0";

export const PERMISSIONS = {
  READ_QUOTES: "read:quotes",
  CREATE_QUOTES: "create:quotes",
  UPDATE_OWN_QUOTES: "update:own-quotes",
  DELETE_OWN_QUOTES: "delete:own-quotes",
  READ_OWN_SUBMISSIONS: "read:own-submissions",
  READ_ALL_SUBMISSIONS: "read:all-submissions",
  APPROVE_QUOTES: "approve:quotes",
  REJECT_QUOTES: "reject:quotes",
  UPDATE_QUOTES: "update:quotes",
  DELETE_QUOTES: "delete:quotes",
  READ_USERS: "read:users",
  MANAGE_USERS: "manage:users",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  User: [
    PERMISSIONS.READ_QUOTES,
    PERMISSIONS.CREATE_QUOTES,
    PERMISSIONS.UPDATE_OWN_QUOTES,
    PERMISSIONS.DELETE_OWN_QUOTES,
    PERMISSIONS.READ_OWN_SUBMISSIONS,
  ],

  Editor: [
    PERMISSIONS.READ_QUOTES,
    PERMISSIONS.CREATE_QUOTES,
    PERMISSIONS.UPDATE_OWN_QUOTES,
    PERMISSIONS.DELETE_OWN_QUOTES,
    PERMISSIONS.READ_OWN_SUBMISSIONS,
    PERMISSIONS.READ_ALL_SUBMISSIONS,
    PERMISSIONS.UPDATE_QUOTES,
    PERMISSIONS.DELETE_QUOTES,
  ],

  Admin: Object.values(PERMISSIONS),
};

export function hasPermission(
  roles: UserRole[],
  permission: Permission,
): boolean {
  return roles.some((role) => ROLE_PERMISSIONS[role].includes(permission));
}

const ROLES_CLAIM = "https://randomquotes.app/roles";

export async function getUserAuthorization() {
  const session = await auth0.getSession();

  const roleClaim = session?.user[ROLES_CLAIM];

  const roles: UserRole[] = Array.isArray(roleClaim)
    ? roleClaim.filter(
        (role): role is UserRole =>
          role === "User" || role === "Editor" || role === "Admin",
      )
    : [];

  return {
    isAuthenticated: !!session,
    roles,

    hasPermission(permission: Permission) {
      return hasPermission(roles, permission);
    },
  };
}

// Checks whether the current user is authorized to perform an action.
// The actual functionality associated with each permission will be implemented in future lessons.
export async function requirePermission(permission: Permission) {
  const authorization = await getUserAuthorization();

  if (!authorization.isAuthenticated) {
    throw new Error("Authentication required.");
  }

  if (!authorization.hasPermission(permission)) {
    throw new Error("You don't have permission to perform this action.");
  }

  return authorization;
}
