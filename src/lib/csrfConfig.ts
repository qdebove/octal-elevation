import { nextCsrf } from "next-csrf";

export const { csrf, setup } = nextCsrf({
  secret: process.env.CSRF_SECRET || "default-secret",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
  },
});
