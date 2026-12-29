import { Auth0Client } from "@auth0/nextjs-auth0/server";

const ROLES_CLAIM = "https://randomquotes.app/roles";

export const auth0 = new Auth0Client({
  async beforeSessionSaved(session) {
    return {
      ...session,
      user: {
        ...session.user,
        [ROLES_CLAIM]: session.user[ROLES_CLAIM],
      },
    };
  },
});
