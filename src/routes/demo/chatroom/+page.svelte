<script>
  import { onDestroy, onMount } from 'svelte';
  import { getSentences } from '../../sentence';

  let VirtualList = $state(null);
  let listRef = $state(null);
  let scrollerEl = $state(null);

  let messages = $state([]);
  let draft = $state('');
  let loadingHistory = $state(false);

  let sequence = 0;
  let oldestMinutesAgo = 0;
  const names = ['Alice', 'Ben', 'Carol', 'Dave', 'Erin'];

  let historyTimer;
  let replyTimer;
  let scrollTimer;

  const hint = $derived(
    oldestMinutesAgo < 300 ? 'Scroll up to load earlier messages' : 'Beginning of the conversation'
  );

  onMount(async () => {
    oldestMinutesAgo = 80;
    messages = buildHistory(80, oldestMinutesAgo);

    VirtualList = (await import('$lib')).default;
    scrollToBottomSoon();
  });

  onDestroy(() => {
    clearTimeout(historyTimer);
    clearTimeout(replyTimer);
    clearTimeout(scrollTimer);
  });

  function loadHistory() {
    if (loadingHistory || oldestMinutesAgo >= 300) {
      return;
    }

    loadingHistory = true;
    historyTimer = setTimeout(() => {
      const nextOldest = oldestMinutesAgo + 20;
      const older = buildHistory(20, nextOldest);

      oldestMinutesAgo = nextOldest;
      messages = [...older, ...messages];
      loadingHistory = false;
    }, 500);
  }

  function send() {
    const text = draft.trim();
    if (!text) {
      return;
    }

    messages = [...messages, createMessage(text, 'me', 0)];
    draft = '';
    scrollToBottomSoon();

    replyTimer = setTimeout(() => {
      const reply = getSentences(1, 2);
      messages = [...messages, createMessage(reply, 'them', 0)];
      scrollToBottomSoon();
    }, 700);
  }

  function buildHistory(count, startMinutesAgo) {
    const result = [];

    for (let i = 0; i < count; i++) {
      const from = (startMinutesAgo - i) % 4 === 0 ? 'me' : 'them';
      result.push(createMessage(getSentences(1, 3), from, startMinutesAgo - i));
    }

    return result;
  }

  function createMessage(text, from, minutesAgo) {
    const time = new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return {
      id: `chat-${sequence++}`,
      from,
      name: from === 'me' ? 'Me' : names[sequence % names.length],
      text,
      time,
    };
  }

  function scrollToBottomSoon() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => listRef?.scrollToBottom(), 0);
  }
</script>

<section class="chat">
  <header class="chat-header flex a-i-c j-c-s">
    <div>
      <h3>Virtual chat room</h3>
      <p>{messages.length} messages rendered by a virtual list</p>
    </div>
    <span class="status" class:busy={loadingHistory}>
      {loadingHistory ? 'Loading…' : 'Online'}
    </span>
  </header>

  <div class="chat-list" bind:this={scrollerEl}>
    {#if VirtualList}
      <VirtualList
        bind:this={listRef}
        dataSource={messages}
        dataKey="id"
        scroller={scrollerEl}
        keeps={20}
        keepOffset
        disabled
        className="chat-content"
        itemClass="chat-item"
        onTop={loadHistory}
      >
        {#snippet item({ item })}
          <div class="chat-row" class:mine={item.from === 'me'}>
            <div class="avatar">{item.name.charAt(0)}</div>
            <div class="bubble">
              <div class="meta">
                <span>{item.name}</span>
                <time>{item.time}</time>
              </div>
              <p>{item.text}</p>
            </div>
          </div>
        {/snippet}
      </VirtualList>
    {/if}

    <div class="history-hint">
      {loadingHistory ? 'Loading earlier messages…' : hint}
    </div>
  </div>

  <form
    class="composer flex a-i-c"
    onsubmit={(event) => {
      event.preventDefault();
      send();
    }}
  >
    <input name="draft" bind:value={draft} placeholder="Type a message…" autocomplete="off" />
    <button type="submit" disabled={!draft.trim()}>Send</button>
  </form>
</section>

<style scoped>
  .chat {
    max-width: 720px;
    border: 1px solid var(--docs-border);
    border-radius: 12px;
    overflow: hidden;
    background: var(--docs-bg);

    .chat-header {
      padding: 16px 20px;
      border-bottom: 1px solid var(--docs-border);
      background: var(--docs-bg-subtle);

      h3 {
        margin: 0;
        font-size: 16px;
      }

      p {
        margin: 4px 0 0;
        font-size: 12px;
        color: var(--docs-text-muted);
      }
    }

    .status {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      color: var(--docs-accent);
      background: var(--docs-code-bg);

      &.busy {
        color: var(--docs-text-muted);
      }
    }

    .chat-list {
      height: 520px;
      overflow: hidden auto;
      background: var(--docs-bg);
      overscroll-behavior: contain;
    }

    .chat-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      padding: 8px 20px;

      &.mine {
        flex-direction: row-reverse;
      }
    }

    .avatar {
      flex: 0 0 32px;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-size: 13px;
      color: var(--docs-text);
      background: var(--docs-code-bg);
    }

    .mine .avatar {
      color: var(--docs-bg);
      background: var(--docs-accent);
    }

    .bubble {
      max-width: 75%;
      padding: 10px 14px;
      border: 1px solid var(--docs-border);
      border-radius: 14px;
      background: var(--docs-bg-subtle);

      p {
        margin: 4px 0 0;
        line-height: 20px;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }
    }

    .mine .bubble {
      color: var(--docs-bg);
      border-color: transparent;
      background: var(--docs-accent);
    }

    .meta {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 11px;
      line-height: 16px;
      color: var(--docs-text-muted);
    }

    .mine .meta {
      color: var(--docs-bg);
    }

    .history-hint {
      position: sticky;
      bottom: 0;
      padding: 8px 20px;
      border-top: 1px solid var(--docs-border);
      font-size: 12px;
      text-align: center;
      color: var(--docs-text-muted);
      background: var(--docs-bg);
    }

    .composer {
      gap: 12px;
      padding: 14px 20px;
      border-top: 1px solid var(--docs-border);
      background: var(--docs-bg-subtle);

      input {
        flex: 1;
        min-width: 0;
        height: 38px;
        padding: 0 12px;
        border: 1px solid var(--docs-border);
        border-radius: 8px;
        outline: none;
        font: inherit;
        color: var(--docs-text);
        background: var(--docs-bg);
      }

      button {
        height: 38px;
        padding: 0 18px;
        border: 0;
        border-radius: 8px;
        font: inherit;
        font-weight: 600;
        color: var(--docs-bg);
        background: var(--docs-accent);
        cursor: pointer;

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }
  }

  :global(.chat-content) {
    font-size: 14px;
  }
</style>
