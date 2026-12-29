import { Window } from "~/components/Window";
import { createSignal } from "solid-js";
import { appPath } from "~/lib/paths";

export default function Home() {
  const [username, setUsername] = createSignal("");

  const submit = (event: Event) => {
    event.preventDefault();
    const name = username().trim();
    if (!name) return;
    try {
      localStorage.setItem("username", name);
    } catch {
      // The dashboard still reads the name from this page if storage is blocked.
    }
    location.href = appPath;
  };

  return (
    <Window>
      <h1>Welcome to Tastebuds</h1>
      <p>
        Enter a Last.fm username. Tastebuds reads that public listening history, rates the taste, and
        gives it a Music Vibe Title.
      </p>
      <p>
        Tastebuds was built by <a href="https://krishg.com">Krish Gupta</a>.
      </p>
      <form class="button-container" onSubmit={submit}>
        <label class="username-label">
          Last.fm username
          <input
            class="username-input"
            name="username"
            autocomplete="username"
            value={username()}
            onInput={(event) => setUsername(event.currentTarget.value)}
            required
          />
        </label>
        <button class="button" type="submit">
          See my taste
        </button>
      </form>
    </Window>
  );
}
