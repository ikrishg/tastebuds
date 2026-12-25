import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import InertiaPlugin from "gsap/InertiaPlugin";
import { onCleanup, onMount, type JSX } from "solid-js";

export function Window(props: { children?: JSX.Element }) {
  let windowRef: HTMLElement | undefined;
  let titleBarRef: HTMLElement | undefined;

  onMount(() => {
    if (!windowRef || !titleBarRef) return;
    gsap.registerPlugin(Draggable, InertiaPlugin);
    const [draggable] = Draggable.create(windowRef, {
      bounds: document.body, // not window: a page taller than the screen would be pushed off the top
      inertia: !matchMedia("(prefers-reduced-motion: reduce)").matches,
      trigger: titleBarRef,
    });
    onCleanup(() => draggable.kill());
  });

  return (
    <main ref={windowRef} class="window">
      <header ref={titleBarRef} class="window-titlebar">
        <div class="window-title">Tastebuds</div>
        {/* Decoration only: they do nothing, so they are not buttons and screen readers skip them. */}
        <div class="window-controls" aria-hidden="true">
          <span class="window-control minimize">-</span>
          <span class="window-control maximize">+</span>
          <span class="window-control close">x</span>
        </div>
      </header>
      <div class="window-content">{props.children}</div>
    </main>
  );
}
