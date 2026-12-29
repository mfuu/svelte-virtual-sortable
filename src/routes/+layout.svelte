<script lang="ts">
  import '../app.css';
  import { page } from '$app/state';
  import { onDestroy, onMount, untrack } from 'svelte';
  import { resolve } from '$app/paths';
  import { browser } from '$app/environment';

  const themeStorageKey = 'svelte-virtual-sortable-theme';

  let { children } = $props();

  let theme = $state('light');
  let activeTab = $state('');
  let activeMenu = $state('');
  let asideMenus = $state([]);
  let asideVisible = $state(false);
  let menuItems = $state({
    guide: [
      { label: 'Start', value: 'start', page: resolve('/guide/start') },
      { label: 'Props', value: 'props', page: resolve('/guide/props') },
      { label: 'Events', value: 'events', page: resolve('/guide/events') },
      { label: 'Methods', value: 'methods', page: resolve('/guide/methods') },
    ],
    demo: [
      { label: 'Basic', value: 'basic', page: resolve('/demo/basic') },
      { label: 'Group', value: 'group', page: resolve('/demo/group') },
      { label: 'Horizontal', value: 'horizontal', page: resolve('/demo/horizontal') },
      { label: 'ScrollTo', value: 'scrollto', page: resolve('/demo/scrollto') },
      { label: 'Table', value: 'table', page: resolve('/demo/table') },
      { label: 'Chatroom', value: 'chatroom', page: resolve('/demo/chatroom') },
    ],
  });

  $effect(() => {
    page.route.id;

    untrack(() => onPageChange());
  });

  function onPageChange() {
    const routeId = page.route.id;
    activeTab = routeId.split('/')[1];
    activeMenu = routeId.split('/')[2];
    asideMenus = menuItems[activeTab];
  }

  function returnToTop() {
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function changeAsideVisible(event: MouseEvent) {
    event.stopPropagation();
    asideVisible = true;
  }

  function changeAsideVisibleHidden(event: MouseEvent) {
    event.stopPropagation();
    asideVisible = false;
  }

  function addClickEventListener() {
    document.addEventListener('click', (e) => changeAsideVisibleHidden(e));
  }

  function removeClickEventListener() {
    document.removeEventListener('click', (e) => changeAsideVisibleHidden(e));
  }

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', theme === 'dark');

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {}
  }

  onMount(() => {
    browser && addClickEventListener();

    let storedTheme = null;
    try {
      storedTheme = localStorage.getItem(themeStorageKey);
    } catch {}

    theme =
      storedTheme ||
      (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  });

  onDestroy(() => {
    browser && removeClickEventListener();
  });
</script>

<header class="header flex a-i-c j-c-s">
  <div class="title flex a-i-c">
    <div class="fill flex a-i-c">
      <span>svelte-virtual-sortable</span>
    </div>
  </div>
  <div class="right flex a-i-c">
    <div class="tabs">
      {#each Object.keys(menuItems) as tab}
        <a class="tab" class:active={tab === activeTab} href={menuItems[tab][0].page}>
          {tab}
        </a>
      {/each}
    </div>
    <div class="divider"></div>
    <button
      type="button"
      class="icon theme-toggle cursor-pointer"
      class:is-dark={theme === 'dark'}
      onclick={toggleTheme}
      title="Toggle dark mode"
    ></button>
    <a
      class="icon social-github cursor-pointer"
      href="https://github.com/mfuu/svelte-virtual-sortable"
      target="_blank"
      title="View source code on GitHub"
    ></a>
  </div>
</header>

{#if asideVisible}
  <div class="backdrop"></div>
{/if}

<aside class="aside" class:visible={asideVisible} onclick={changeAsideVisibleHidden}>
  <ul class="group">
    {#each asideMenus as menu}
      <li
        class="menu-item"
        class:active={menu.value === activeMenu}
        onclick={changeAsideVisibleHidden}
      >
        <a href={menu.page}>{menu.label}</a>
      </li>
    {/each}
  </ul>
</aside>

<section class="local-nav flex a-i-c j-c-s">
  <div class="left">
    <div class="cursor-pointer flex a-i-c" onclick={changeAsideVisible}>
      <span class="icon"></span>
      <span class="label">Menu</span>
    </div>
  </div>
  <div class="right">
    <span class="label cursor-pointer" onclick={returnToTop}>Return to top</span>
  </div>
</section>

<main class="main">
  <div class="content">
    {@render children()}
  </div>
</main>

<style>
  .header {
    position: relative;
    top: 0;
    z-index: 30;
    height: 64px;
    width: 100%;

    .title {
      padding: 0 32px;
      width: 272px;
      height: 100%;
      font-size: 16px;
      font-weight: 600;
      background-color: transparent;
      border-bottom: 1px solid var(--docs-border);
    }

    .fill {
      height: 100%;
      border-bottom: 1px solid transparent;
    }

    .right {
      flex: 1;
      justify-content: flex-end;
      height: 100%;
      padding-right: 32px;
      border-bottom: 1px solid var(--docs-border);
      background: var(--docs-bg);

      .icon {
        width: 20px;
        height: 20px;
        color: var(--docs-text-muted);

        &:hover {
          color: var(--docs-text);
        }
      }

      .theme-toggle {
        margin-right: 20px;
        padding: 0;
        border: 0;
        background-color: currentColor;
        mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'/%3E%3C/svg%3E")
          no-repeat;

        &.is-dark {
          mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='5'/%3E%3Cpath d='M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42'/%3E%3C/svg%3E")
            no-repeat;
        }
      }
    }

    .tab {
      padding: 0 12px;
      cursor: pointer;

      &.active,
      &:hover {
        color: var(--docs-accent);
      }

      &.active {
        font-weight: 600;
      }
    }

    .divider {
      margin-left: 16px;
      margin-right: 24px;
      width: 1px;
      height: 24px;
      background-color: var(--docs-border);
    }
  }

  .backdrop {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 50;
    background: var(--docs-overlay);
    transition: opacity 0.5s;
  }

  .aside {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 25;
    padding: 32px 32px 96px;
    width: 272px;
    background-color: var(--docs-bg-subtle);
    opacity: 0;
    overflow-x: hidden;
    overflow-y: auto;
    transform: translate(-100%);
    transition:
      opacity 0.5s,
      transform 0.25s ease;
    overscroll-behavior: contain;

    &.visible {
      z-index: 60;
      opacity: 1;
      transform: translate(0);
    }

    .group {
      padding-top: 10px;
    }

    .menu-item {
      padding: 4px 0;
      line-height: 24px;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.25s;
      cursor: pointer;

      &.active {
        color: var(--docs-accent);
        font-weight: 700;
      }
    }
  }

  .local-nav {
    position: sticky;
    top: 0;
    left: 0;
    z-index: 20;
    width: 100%;
    height: 48px;
    padding: 0 32px;
    border-bottom: 1px solid var(--docs-border);
    background: var(--docs-bg);

    .icon {
      display: inline-block;
      font-size: 14px;
      margin-right: 8px;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M21 6H3M15 12H3M17 18H3'/%3E%3C/svg%3E")
        no-repeat;
    }

    .label {
      font-size: 12px;

      &:hover {
        color: var(--docs-text);
      }
    }
  }

  .content {
    max-width: 800px;
    margin: 0 auto;
    padding: 32px 24px;
  }

  @media (min-width: 960px) {
    .header {
      position: fixed;
    }

    .header .title {
      border-bottom-color: transparent;
    }

    .header .fill {
      border-bottom-color: var(--docs-border);
    }

    .aside {
      padding-top: 64px;
      max-width: 100%;
      background-color: var(--docs-bg-subtle);
      opacity: 1;
      visibility: visible;
      box-shadow: none;
      transform: translate(0);
    }

    .main {
      padding-top: 64px;
      padding-left: 272px;
    }

    .local-nav {
      display: none;
    }

    .content {
      padding: 48px 32px;
    }
  }

  @media (min-width: 768px) {
    .content {
      padding: 48px 32px;
    }
  }
</style>
