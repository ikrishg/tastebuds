import { createEffect, createSignal, on, Show } from "solid-js";
import type { RangeId } from "~/lib/ranges";
import { homePath } from "~/lib/paths";

export function ShareCard(props: { user: string; vibe: string; range: RangeId; songs: string[] }) {
  const [status, setStatus] = createSignal<string | null>(null);
  const shareText = () =>
    `${props.user}'s Tastebuds vibe: ${props.vibe}${
      props.songs.length ? `. Top songs: ${props.songs.join("; ")}` : ""
    }`;
  createEffect(on(shareText, () => setStatus(null), { defer: true }));
  const shareUrl = () => `${location.origin}${homePath}`;

  const copyLink = async () => {
    const url = shareUrl();
    try {
      if (navigator.share) {
        await navigator.share({ title: "My Tastebuds vibe", text: shareText(), url });
        return;
      }
      await navigator.clipboard.writeText(`${shareText()} ${url}`);
      setStatus("Copied.");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus(`Couldn't copy automatically. Here's the link: ${url}`);
    }
  };

  return (
    <section class="share-card">
      <h2>📤 Share your vibe</h2>
      <p class="music-vibe-text">{props.vibe}</p>
      <div class="button-container">
        <button class="button" onClick={copyLink}>
          🔗 Share
        </button>
      </div>
      <Show when={status()}>
        <p class="share-status">{status()}</p>
      </Show>
    </section>
  );
}
