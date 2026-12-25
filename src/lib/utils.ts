import { clearAllForUser } from "./storage";

export const formatTime = (ms: number): string => {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

/** Forget the user and everything saved about them, then go home. */
export const logOut = (): void => {
  localStorage.removeItem("username");
  localStorage.removeItem("sessionKey"); // saved by versions before the key stayed on the server
  clearAllForUser();
  location.href = "/";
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
