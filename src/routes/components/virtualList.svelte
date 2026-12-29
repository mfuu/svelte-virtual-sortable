<script lang="ts">
  import { onMount } from 'svelte';
  import { getPageData, type DataItem } from '../sentence';
  import type { DropEvent, VirtualListProps } from '$lib/types';

  let {
    itemClass,
    item: itemSnippet,
    header: headerSnippet,
    footer: footerSnippet,
    ...restProps
  }: Partial<VirtualListProps<DataItem>> = $props();

  let context = $state(null);
  let mounted = $state(false);
  let VirtualList = $state(null);

  onMount(async () => {
    VirtualList = (await import('$lib')).default;

    mounted = true;
  });

  let items = $state(getPageData(1000, 0));

  function onDrop(event: DropEvent<DataItem>) {
    items = event.list;
  }

  export function dispatchEvent(event, ...args) {
    context[event](...args);
  }
</script>

{#if mounted}
  <VirtualList
    bind:this={context}
    dataSource={items}
    dataKey="id"
    handle=".handle"
    itemClass={itemClass || 'list-item'}
    chosenClass="chosen"
    {...restProps}
    {onDrop}
  >
    {#snippet header()}
      {#if headerSnippet}
        {@render headerSnippet()}
      {/if}
    {/snippet}

    {#snippet item({ item, index, key })}
      {@render itemSnippet({ item, index, key })}
    {/snippet}

    {#snippet footer()}
      {#if footerSnippet}
        {@render footerSnippet()}
      {/if}
    {/snippet}
  </VirtualList>
{/if}

<style scoped>
  :global(.list-item) {
    position: relative;
    border-radius: 5px;
    box-shadow: 0px 2px 10px -5px var(--docs-list-item-border);
    padding: 16px;
  }

  :global(.chosen) {
    box-shadow: 0px 0px 0px 2px var(--docs-drop-border);
  }

  :global(.handle) {
    cursor: grab;
    text-align: right;
  }
</style>
