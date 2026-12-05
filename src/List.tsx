import * as React from 'react';
import { forwardRef } from 'react';
import RawList from './RawList';
import VirtualList from './VirtualList';
import type { Group } from './hooks/useGroupSegments';

// ============================== Types ===============================
export type RowKey<T> = keyof T | ((item: T, index: number) => React.Key);

export type ScrollAlign = 'top' | 'bottom' | 'auto';

export type ListySemanticName = 'root' | 'item' | 'groupHeader';

export type ListyClassNames = Partial<Record<ListySemanticName, string>>;

export type ListyStyles = Partial<
  Record<ListySemanticName, React.CSSProperties>
>;

export interface GroupScrollToConfig {
  groupKey: React.Key;
  align?: ScrollAlign;
  offset?: number;
}

export interface KeyScrollToConfig {
  key: React.Key;
  align?: ScrollAlign;
  offset?: number;
}

export interface PositionScrollToConfig {
  left?: number;
  top?: number;
}

export type ListyScrollToConfig =
  | number
  | null
  | KeyScrollToConfig
  | PositionScrollToConfig
  | GroupScrollToConfig;

export interface ListyRef {
  scrollTo: (config?: ListyScrollToConfig) => void;
}

/**
 * Native attributes forwarded to the root element.
 * - `children` / `dangerouslySetInnerHTML`: content is rendered by `itemRender`.
 * - `dir`: use `direction` instead, which also toggles the RTL class.
 * - `onScroll`: declared below with the same semantics.
 */
export type ListyHTMLAttributes = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children' | 'dangerouslySetInnerHTML' | 'dir' | 'onScroll'
>;

export interface ListyProps<
  T,
  K extends React.Key = React.Key,
> extends ListyHTMLAttributes {
  items?: T[];
  sticky?: boolean;
  itemHeight?: number;
  height?: number;
  group?: Group<T, K>;
  virtual?: boolean;
  scrollWidth?: number;
  direction?: 'ltr' | 'rtl';
  prefixCls?: string;
  rowKey: RowKey<T>;
  classNames?: ListyClassNames;
  styles?: ListyStyles;
  onScroll?: React.UIEventHandler<HTMLElement>;
  itemRender: (item: T, index: number) => React.ReactNode;
}

export interface ListComponentProps<
  T,
  K extends React.Key = React.Key,
> extends ListyHTMLAttributes {
  data: T[];
  sticky?: boolean;
  itemHeight?: number;
  height?: number;
  group?: Group<T, K>;
  scrollWidth?: number;
  direction?: 'ltr' | 'rtl';
  prefixCls: string;
  rowKey: RowKey<T>;
  classNames?: ListyClassNames;
  styles?: ListyStyles;
  onScroll?: React.UIEventHandler<HTMLElement>;
  itemRender: (item: T, index: number) => React.ReactNode;
}

function Listy<T, K extends React.Key = React.Key>(
  props: ListyProps<T, K>,
  ref: React.Ref<ListyRef>,
) {
  // ============================== Props ==============================
  const {
    items,
    virtual = true,
    prefixCls = 'rc-listy',
    // Excluded from the types; also drop it at runtime for untyped callers,
    // since the root always renders its own children.
    dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
    ...restProps
  } = props as ListyProps<T, K> &
    Pick<React.HTMLAttributes<HTMLDivElement>, 'dangerouslySetInnerHTML'>;

  // =============================== Data ===============================
  const data = React.useMemo(() => items || [], [items]);

  // ============================== Render ===============================
  const sharedListProps = {
    ...restProps,
    data,
    prefixCls,
    ref,
  };

  const listNode = virtual ? (
    <VirtualList {...sharedListProps} />
  ) : (
    <RawList {...sharedListProps} />
  );

  return listNode;
}

// Const to support generic with forwardRef
const ListyWithForwardRef = forwardRef(Listy) as <
  T,
  K extends React.Key = React.Key,
>(
  props: ListyProps<T, K> & { ref?: React.Ref<ListyRef> },
) => React.ReactElement;

export default ListyWithForwardRef;
