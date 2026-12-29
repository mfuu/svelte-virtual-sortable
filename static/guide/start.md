# Start

## Install

```sh [npm]
npm i svelte-virtual-sortable
```

## Simple Usage

```ts
<script>
  import VirtualList from 'svelte-virtual-sortable';

  let items = [
    { id: 'a', text: 'a' },
    { id: 'b', text: 'b' },
    { id: 'c', text: 'c' },
  ];

  function onDrop(event) {
    items = event.list;
  }
</script>

<VirtualList
  dataSource={items}
  dataKey="id"
  handle=".handle"
  style={{ height: '500px' }}
  onDrop={onDrop}
>
  {#snippet item({ item, index, key })}
    <span class="handle">☰</span>
    <p>{item.text}</p>
  {/snippet}
</VirtualList>
```
