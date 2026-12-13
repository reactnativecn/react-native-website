---
id: global-resizeobserver
title: ResizeObserver 🧪
---

import CanaryAPIWarning from './\_canary-channel-api-warning.mdx';

<CanaryAPIWarning />

全局 [`ResizeObserver`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) 接口，遵循 Web 规范定义。它会报告元素内容盒或边框盒的尺寸变化。

与 `onLayout` 属性相比，`ResizeObserver` 允许你在渲染某个[元素](element-nodes)的组件之外观察该元素，还可以选择要观察的盒，并用同一个观察器观察多个元素。

通知会在引发布局变化的任务及其微任务全部执行完毕后异步发出。回调会在该布局变化绘制到屏幕之前执行。

```tsx
function MyComponent() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (element == null) {
      return;
    }

    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const {inlineSize, blockSize} = entry.borderBoxSize[0];
        console.log(`New size: ${inlineSize}x${blockSize}`);
      }
    });

    observer.observe(element, {box: 'border-box'});

    return () => observer.disconnect();
  }, []);

  return <View ref={ref} />;
}
```

---

# 参考 {/* #reference */}

## 构造函数 {/* #constructor */}

### `ResizeObserver()`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver/ResizeObserver)。

创建一个新的 `ResizeObserver` 对象。当任一被观察元素的尺寸发生变化时，它会执行指定的回调函数。

```ts
new ResizeObserver(callback);
```

#### 参数 {/* #parameters */}

**`callback`**

当被观察元素的尺寸发生变化时调用的函数。开始观察每个元素时，回调也会收到该元素的初始尺寸。当被观察元素被移除或通过 `display: 'none'` 隐藏时，回调收到的尺寸为 0。回调接收两个参数：

- `entries`：一个 [`ResizeObserverEntry`](global-resizeobserverentry) 对象数组，每个尺寸发生变化的被观察元素对应一个对象。
- `observer`：调用该回调的 `ResizeObserver` 实例。

## 实例方法 {/* #instance-methods */}

### `disconnect()`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver/disconnect)。

停止 `ResizeObserver` 对象对所有目标的观察。

### `observe()`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver/observe)。

告知 `ResizeObserver` 开始观察指定的目标[元素](element-nodes)。

```ts
observe(target, options?)
```

对同一目标使用相同的 `box` 选项再次调用 `observe()` 不会产生任何效果。使用不同的 `box` 选项调用时，会替换该目标先前的观察设置。

#### 参数 {/* #parameters-1 */}

**`target`**

要观察的[元素](element-nodes)。

**`options`**（可选）

一个可选对象，包含以下属性：

| 名称  | 类型   | 说明                                                                                                                                   |
| ----- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `box` | string | 指定要观察哪个盒的尺寸变化。可选值为 `"content-box"`、`"border-box"` 和 `"device-pixel-content-box"`。未指定时默认为 `"content-box"`。 |

### `unobserve()`

参见 [MDN 文档](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver/unobserve)。

告知 `ResizeObserver` 停止观察指定的目标元素。
