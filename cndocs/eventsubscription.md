---
id: eventsubscription
title: EventSubscription 对象类型
---

`EventSubscription` 对象由注册事件监听器的方法返回，例如 [`AppState.addEventListener()`](appstate#addeventlistener)。它表示其中一个监听器。请保留该对象，在不再需要监听器时调用它的 [`remove()`](#remove) 方法。

返回 `EventSubscription` 的 API 没有 `removeEventListener()` 方法。请改为对订阅对象调用 `remove()`。

## 示例

在 effect 中订阅，并在清理函数中移除订阅。组件卸载时，这会停止监听器。

```tsx
useEffect(() => {
  const subscription = AppState.addEventListener(
    'change',
    nextAppState => {
      console.log('AppState', nextAppState);
    },
  );

  return () => {
    subscription.remove();
  };
}, []);
```

## 方法

### `remove()`

```tsx
remove(): void;
```

移除创建此订阅时对应的监听器。调用后，监听器不会再响应后续发出的事件。再次调用 `remove()` 不会产生任何效果。

## 使用该对象的 API

- [`AccessibilityInfo`](accessibilityinfo#addeventlistener)
- [`Appearance`](appearance#addchangelistener)
- [`AppState`](appstate#addeventlistener)
- [`BackHandler`](backhandler#addeventlistener)
- [`Dimensions`](dimensions#addeventlistener)
- [`Keyboard`](keyboard#addlistener)
- [`Linking`](linking#addeventlistener)
- [`CodegenTypes.EventEmitter`](the-new-architecture/native-modules-custom-events)
