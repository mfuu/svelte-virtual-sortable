import type { EventType, Group, ScrollSpeed, SortableEvent } from 'sortable-dnd';
import type { KeyPath, Range, ScrollEvent } from './core';
import type { Snippet } from 'svelte';

export type Getter<T> = () => T;

export type KeyValueType = any;

export type DataKey<T> = KeyPath<T> | ((item: T) => KeyValueType);

export type CallbackEvent =
  'onTop' | 'onBottom' | 'onScroll' | 'onDrag' | 'onDrop' | 'onRangeChange';

export interface DragEvent<T> {
  key: KeyValueType;
  index: number;
  item: T;
  event: SortableEvent;
}

export interface DropEvent<T> {
  key: KeyValueType;
  list: T[];
  item: T;
  oldList: T[];
  event: SortableEvent;
  changed: boolean;
  oldIndex: number;
  newIndex: number;
}

export interface VirtualListProps<T> {
  dataKey?: DataKey<T> | ((item: T) => KeyValueType);
  dataSource: T[];

  size?: number;
  keeps?: number;
  buffer?: number;
  group?: Group | string;
  handle?: string | ((event: EventType) => boolean);
  lockAxis?: 'x' | 'y';
  scroller?: HTMLElement | Document;
  direction?: 'vertical' | 'horizontal';
  tableMode?: boolean;
  draggable?: string;
  debounceTime?: number;
  throttleTime?: number;

  delay?: number;
  disabled?: boolean;
  sortable?: boolean;
  animation?: number;
  keepOffset?: boolean;
  autoScroll?: boolean;
  scrollSpeed?: ScrollSpeed;
  appendToBody?: boolean;
  scrollThreshold?: number;
  delayOnTouchOnly?: boolean;
  dropOnAnimationEnd?: boolean;

  ghostStyle?: Partial<CSSStyleDeclaration>;
  ghostClass?: string;
  chosenClass?: string;
  placeholderClass?: string;

  rootTag?: string;
  style?: Partial<CSSStyleDeclaration>;
  className?: string;
  wrapTag?: string;
  wrapStyle?: Partial<CSSStyleDeclaration>;
  wrapClass?: string;
  itemTag?: string;
  itemStyle?: Partial<CSSStyleDeclaration>;
  itemClass?: string;

  item?: Snippet<[{ item: T; index: number; key: KeyValueType }]>;
  header?: Snippet;
  footer?: Snippet;

  onTop?: () => void;
  onBottom?: () => void;
  onScroll?: (event: ScrollEvent) => void;
  onDrag?: (event: DragEvent<T>) => void;
  onDrop?: (event: DropEvent<T>) => void;
  onRangeChange?: (range: Range) => void;
}

export interface ListItemProps {
  tag: string;
  key: KeyValueType;
  style: Partial<CSSStyleDeclaration>;
  className: string;
  isHorizontal: boolean;
  onResize: (key: KeyValueType, size: number) => void;
  children?: Snippet;
}
