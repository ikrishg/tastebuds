import { createSignal, onMount, Show } from "solid-js";
import { Window } from "~/components/Window";
import { apiKey } from "~/config";
import { hasBrowserAI } from "~/lib/client-ai";

export default function Home() {
  // Checked after mount: the server can't know what the visitor's browser supports.
  const [noAI, setNoAI] = createSignal(false);
  onMount(async () => setNoAI(!(await hasBrowserAI())));

  return (
    <Window>
      <h1>What does your music say about you?</h1>
      <p>
        Tastebuds reads your recent Last.fm plays and sums up your taste in a few words, with a rating out of 10. It
        also shows your top songs and artists, and compares you with a friend.
      </p>
      <div class="button-container">
        <a class="button" href={`https://www.last.fm/api/auth/?api_key=${apiKey}`}>
          Log in with Last.fm
        </a>
      </div>
      <p class="fine-print">
        You need a Last.fm account. The vibe line is written by the AI built into Chrome on desktop, so your listening
        data isn't sent to an AI company.
      </p>
      <Show when={noAI()}>
        <p class="fine-print" role="note">
          <strong>This browser doesn't have that AI.</strong> You'll still get your top songs, artists and friend
          score, but no vibe line.
        </p>
      </Show>
      <p class="fine-print">
        Built by <a href="https://krishg.com">Krish Gupta</a>.{" "}
        <a href="https://github.com/ikrishg/tastebuds">Source on GitHub</a>
      </p>
    </Window>
  );
}
