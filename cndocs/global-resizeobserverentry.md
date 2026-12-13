---
id: global-resizeobserverentry
title: ResizeObserverEntry 🧪
---

import CanaryAPIWarning from './\_canary-channel-api-warning.mdx';

<CanaryAPIWarning />

[`ResizeObserverEntry`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry) 接口，遵循 Web 规范定义。它描述了被观察元素在尺寸变化后的新尺寸。

`ResizeObserverEntry` 的实例通过 [`ResizeObserver`](global-resizeobserver) 回调函数的 `entries` 参数传递。这些实例不能直接创建。

---

# 参考 {/* #reference */}

## 实例属性 {/* #instance-properties */}

### `borderBoxSize`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/borderBoxSize)。

一个 [`ResizeObserverSize`](global-resizeobserversize) 对象数组，包含被观察元素的新边框盒尺寸。在 React Native 中，此数组始终只有一个元素。

### `contentBoxSize`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentBoxSize)。

一个 [`ResizeObserverSize`](global-resizeobserversize) 对象数组，包含被观察元素的新内容盒尺寸，即不计边框和内边距的尺寸。在 React Native 中，此数组始终只有一个元素。

### `contentRect`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentRect)。

一个表示被观察元素的新内容盒的 `DOMRectReadOnly` 对象。其 `x` 和 `y` 值分别为该元素的左内边距和上内边距。

### `devicePixelContentBoxSize`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/devicePixelContentBoxSize)。

一个 [`ResizeObserverSize`](global-resizeobserversize) 对象数组，包含被观察元素以设备像素为单位的新内容盒尺寸。尺寸值四舍五入到最接近的整数。在 React Native 中，此数组始终只有一个元素。

### `target`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/target)。

尺寸发生变化的[元素](element-nodes)。
