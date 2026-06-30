import { atom } from "jotai";
import { jotaiStore } from "./store";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export const authStatusAtom = atom<AuthStatus>("loading");
export const accessTokenAtom = atom<string | null>(null);

export const unauthenticUser = () => {
  jotaiStore.set(accessTokenAtom, null);
  jotaiStore.set(authStatusAtom, "unauthenticated");
};

export const authenticUser = (token: string) => {
  jotaiStore.set(accessTokenAtom, token);
  jotaiStore.set(authStatusAtom, "authenticated");
};
