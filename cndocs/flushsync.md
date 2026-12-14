---
id: flushsync
title: flushSync 🧪
---

import CanaryAPIWarning from './\_canary-channel-api-warning.mdx';

<CanaryAPIWarning />

:::warning

很少需要使用 `flushSync`，它可能会降低应用的性能。请尽可能让 React 自行调度更新。

:::

`flushSync` 可以强制 React 同步应用回调中安排的更新。它的行为与 [`react-dom` 中的 `flushSync`](https://react.dev/reference/react-dom/flushSync) 相同。

```tsx
flushSync(callback);
```

---

## 用法 {/* #usage */}

### 更新后立即读取布局 {/* #reading-the-layout-right-after-an-update */}

React 通常会批量处理状态更新，稍后再应用它们。大多数情况下，这正是你想要的行为。有时，你需要立即提交更新，例如：

- 你需要同步读取更新后的视图布局，例如使用 [`getBoundingClientRect()`](element-nodes)。
- 你在 [`ResizeObserver`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) 的回调中响应尺寸变化，并且需要在尺寸变化的同一帧显示更新，以免用户看到中间状态。
- 你需要集成某个原生 API，而该 API 要求在回调返回前完成 UI 更新。

将这些更新放在 `flushSync` 的回调中，让 React 在 `flushSync` 返回前提交它们：

```tsx
import {useRef, useState} from 'react';
import {Button, View, flushSync} from 'react-native';

function ExpandablePanel({children, onExpand}) {
  const ref = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  function handlePress() {
    flushSync(() => {
      setIsExpanded(true);
    });
    // The panel is already expanded here, so this reads its new size.
    onExpand(ref.current.getBoundingClientRect());
  }

  return (
    <View ref={ref}>
      <Button title="Expand" onPress={handlePress} />
      {isExpanded ? children : null}
    </View>
  );
}
```

### 在尺寸变化时更新 UI {/* #updating-the-ui-in-response-to-a-size-change */}

`ResizeObserver` 会在布局计算完成后、UI 更新绘制到屏幕前调用回调。回调中安排的更新通常要到之后的某一帧才会应用，因此用户会短暂看到处于新尺寸的旧 UI。将这些更新放在 `flushSync` 的回调中，就能在尺寸变化的同一帧显示更新：

```tsx
import {useEffect, useRef, useState} from 'react';
import {View, flushSync} from 'react-native';

function ResponsiveRow({children}) {
  const ref = useRef(null);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      const {width} = entries[0].contentRect;
      flushSync(() => {
        setIsCompact(width < 400);
      });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <View
      ref={ref}
      style={{flexDirection: isCompact ? 'column' : 'row'}}>
      {children}
    </View>
  );
}
```

---

## 参考 {/* #reference */}

### `flushSync(callback?)`

调用 `flushSync` 可以强制 React 执行尚未完成的工作，并同步更新 UI。

```tsx
flushSync(() => {
  setSomething(123);
});
```

#### 参数 {/* #parameters */}

**`callback`**（可选）

一个函数。React 会立即调用它，并同步处理它安排的所有更新。React 还会处理其他待处理的同步工作，例如在 `onPress` 等离散事件处理函数中安排的更新。

如果不传入回调，React 只会处理待处理的同步工作。

#### 返回值 {/* #returns */}

返回 `callback` 的返回值。如果未传入回调，则返回 `undefined`。

#### 注意事项 {/* #caveats */}

- `flushSync` 可能会显著降低性能，请尽量少用。
- `flushSync` 内部的更新始终使用最高优先级，即使你在 [`startTransition`](https://react.dev/reference/react/startTransition) 内调用它。`flushSync` 返回后安排的更新会保留原有的优先级。
- 如果你在 React 正在渲染或提交时调用 `flushSync`（例如在组件函数体、`useLayoutEffect` 或 `useEffect` 中），React 无法同步应用更新。React 会在开发模式下记录一条错误，并在当前渲染结束后应用这些更新。
- `flushSync` 可能会强制处于挂起状态的 [Suspense](https://react.dev/reference/react/Suspense) 边界显示备用内容。
- `flushSync` 仅适用于 React Native 渲染器。同一 JavaScript 环境中其他 React 根节点的更新不受影响，例如测试中通过 `react-test-renderer` 创建的根节点。在测试中请改用 [`act`](https://react.dev/reference/react/act)。
