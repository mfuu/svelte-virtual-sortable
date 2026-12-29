<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { cssStringify } from './utils.js';
  import type { ListItemProps } from './types.d.ts';

  let { tag, key, style, className, isHorizontal, onResize, children }: ListItemProps = $props();

  let itemRef: HTMLElement | null;
  let observer: ResizeObserver | null;

  onMount(() => {
    itemRef && itemRef.setAttribute('role', 'item');

    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        const sizeKey = isHorizontal ? 'offsetWidth' : 'offsetHeight';
        const size = itemRef[sizeKey];
        onResize(key, size);
      });
      itemRef && observer?.observe(itemRef);
    }
  });

  onDestroy(() => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  });
</script>

<svelte:element
  this={tag}
  bind:this={itemRef}
  style={cssStringify(style)}
  class={className}
  data-key={key}
>
  {@render children?.()}
</svelte:element>
