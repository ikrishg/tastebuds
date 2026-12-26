import { Window } from "~/components/Window";
import { createSignal, onMount, Show } from "solid-js";
import { clearAllForUser } from "~/lib/storage";
import { dropLegacySessionKey } from "~/lib/utils";

export default function Callback() {
  const [loading, setLoading] = createSignal(true);
  const [userName, setUserName] = createSignal<string | null>(null);
  const [error, setError] = createSignal<string | null>(null);
  const [debugInfo, setDebugInfo] = createSignal<any>(null);
  const [needsReauth, setNeedsReauth] = createSignal(false);

  const [retry, setRetry] = createSignal<(() => void) | null>(null);

  const isReauthError = (errorCode: number): boolean => {
    return [4, 9, 14, 15].includes(errorCode);
  };

  onMount(() => {
    const urlParams = new URLSearchParams(window.location.search);

    const token = urlParams.get("token");

    // Take the token out of the address before anything can log it or pass it on as a referrer.
    history.replaceState(null, "", location.pathname);
    dropLegacySessionKey();

    if (!token) {
      location.replace("/");
      return;
    }

    exchange(token);
  });

  const exchange = (token: string) => {
    setLoading(true);
    setError(null);
    setDebugInfo(null);
    setRetry(null);

    fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok && typeof data.error !== "number") {
          setLoading(false);
          setError("Server error - Please try again later");
          setDebugInfo({
            status: response.status,
            fullResponse: data,
            timestamp: new Date().toISOString(),
          });
          return;
        }

        if (data.error) {
          const errorCode = data.error;

          setLoading(false);

          if (isReauthError(errorCode)) {
            setError("Authentication expired. Please login again.");
            setNeedsReauth(true);
            setTimeout(() => {
              location.href = "/";
            }, 3000);
          } else {
            setError("Developer Error - Please check the debug info below:");
            setDebugInfo({
              errorCode,
              errorMessage: data.message || "No error message provided",
              fullResponse: data,
              timestamp: new Date().toISOString(),
            });
          }
          return;
        }

        if (data.name) {
          setLoading(false);

          // A different person on this browser must not see the last one's vibes.
          if (localStorage.getItem("username") !== data.name) clearAllForUser();
          localStorage.setItem("username", data.name);
          setUserName(data.name);

          location.replace("/app"); // so Back doesn't return to a used login token
        } else {
          setError("Unexpected response format from Last.fm");
          setDebugInfo({
            fullResponse: data,
            timestamp: new Date().toISOString(),
          });
          setLoading(false);
        }
      })
      .catch((fetchError) => {
        setError("Network error - Please check your connection and try again");
        setDebugInfo({
          error: fetchError.message,
          timestamp: new Date().toISOString(),
        });
        // The token is no longer in the address, so refreshing can't repeat this. Offer it here.
        setRetry(() => () => exchange(token));
        setLoading(false);
      });
  };

  return (
    <>
      <Show when={loading()}>
        <Window>
          <div class="loading-container">
            <h1>
              Loading<span class="loading-dots"></span>
            </h1>
          </div>
        </Window>
      </Show>

      <Show when={error()}>
        <Window>
          <div class="error-container">
            <h1 class="error-title">
              {needsReauth() ? "Authentication Required" : "Error"}
            </h1>
            <p>{error()}</p>

            <Show when={needsReauth()}>
              <p class="redirect-notice">
                Redirecting to login in a few seconds...
              </p>
            </Show>

            <Show when={!needsReauth()}>
              <div class="button-container">
                <Show when={retry()}>
                  <button class="button" onClick={() => retry()?.()}>
                    Try again
                  </button>
                </Show>
                {/* replace: this page has no token left, so Back must not land on it */}
                <button class="button" onClick={() => location.replace("/")}>
                  Back to login
                </button>
              </div>
            </Show>

            <Show when={debugInfo()}>
              <div class="debug-info">
                <h3>Debug Information:</h3>
                <pre>{JSON.stringify(debugInfo(), null, 2)}</pre>
              </div>
            </Show>
          </div>
        </Window>
      </Show>

      <Show when={!loading() && !error()}>
        <Window>
          <div class="success-container">
            <h1>Welcome, {userName()}!</h1>
            <p class="redirect-notice">Redirecting to your dashboard...</p>
          </div>
        </Window>
      </Show>
    </>
  );
}
