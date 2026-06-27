import { atom } from "jotai";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export const authStatusAtom = atom<AuthStatus>("loading");
export const accessTokenAtom = atom<string | null>(null);
