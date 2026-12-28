import type { Action } from "svelte/action";

/**
 * Dispatches an `onclickoutside` event when a click occurs outside `node`.
 * The third type parameter registers `onclickoutside` as a valid attribute
 * on elements using `use:clickOutside`.
 */
export const clickOutside: Action<
  HTMLElement,
  undefined,
  { onclickoutside: (e: CustomEvent) => void }
> = (node) => {
  const handleClick = (event: MouseEvent) => {
    if (node && !node.contains(event.target as Node) && !event.defaultPrevented) {
      node.dispatchEvent(new CustomEvent("clickoutside"));
    }
  };

  document.addEventListener("click", handleClick, true);

  return {
    destroy() {
      document.removeEventListener("click", handleClick, true);
    },
  };
};
