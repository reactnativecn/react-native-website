---
id: global-resizeobserversize
title: ResizeObserverSize 🧪
---

import CanaryAPIWarning from './\_canary-channel-api-warning.mdx';

<CanaryAPIWarning />

[`ResizeObserverSize`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverSize) 接口，遵循 Web 规范定义。它分别记录盒在行内方向和块方向上的尺寸。

[`ResizeObserverEntry`](global-resizeobserverentry) 的 `borderBoxSize`、`contentBoxSize` 和 `devicePixelContentBoxSize` 属性返回的数组中包含 `ResizeObserverSize` 实例。这些实例不能直接创建。

---

# 参考 {/* #reference */}

## 实例属性 {/* #instance-properties */}

### `blockSize`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverSize/blockSize)。

盒在块方向上的尺寸。React Native 始终使用水平书写模式，因此该值是盒的高度。

### `inlineSize`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverSize/inlineSize)。

盒在行内方向上的尺寸。React Native 始终使用水平书写模式，因此该值是盒的宽度。
