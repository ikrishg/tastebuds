import { clearAllForUser } from "./storage";

export const formatTime = (ms: number): string => {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

/** Older versions saved the Last.fm session key here. It never expires and nothing uses it. */
export const dropLegacySessionKey = (): void => {
  try {
    localStorage.removeItem("sessionKey");
  } catch {
    // Storage is blocked, so there is nothing saved to remove.
  }
};

/** Forget the user and everything saved about them, then go home. */
export const logOut = (): void => {
  localStorage.removeItem("username");
  dropLegacySessionKey();
  clearAllForUser();
  location.replace("/"); // so Back doesn't return to the dashboard
};

export const handleAuthError = (): void => {
  logOut();
};

export const isAuthError = (errorMessage: string): boolean => {
  return (
    errorMessage.includes("Unauthorized") ||
    errorMessage.includes("401") ||
    /invalid session/i.test(errorMessage)
  );
};
