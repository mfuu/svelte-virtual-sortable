# Methods

Get an instance with `bind:this` and call the methods below:

```svelte
<script lang="ts">
  import VirtualList from 'svelte-virtual-sortable';

  let items = [{ id: 1 }];
  let ref: ReturnType<typeof VirtualList>;
</script>

<VirtualList bind:this={ref} dataSource={items} dataKey="id">
  {#snippet item({ item })}
    <div>{item.id}</div>
  {/snippet}
</VirtualList>

<button onclick={() => ref?.scrollToBottom()}>scroll to bottom</button>
```

## `getSize(key)`

Get the size of the current item by unique key value.

## `getOffset()`

Get the current scroll offset.

## `getClientSize()`

Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`).

## `getScrollSize()`

Get all scroll size (`scrollHeight` or `scrollWidth`).

## `scrollToTop()`

Scroll to the top of the list.

## `scrollToBottom()`

Scroll to the bottom of the list.

## `scrollToKey(key, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `dataKey` position.

## `scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `index` position.

## `scrollToOffset(offset)`

Scroll to the specified offset.
