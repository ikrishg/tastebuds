import { onMount } from "solid-js";
import { homePath } from "~/lib/paths";

export default function Callback() {
  onMount(() => {
    location.replace(homePath);
  });
  return null;
}
