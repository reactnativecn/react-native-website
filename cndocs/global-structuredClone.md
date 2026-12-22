---
id: global-structuredClone
title: structuredClone
---

Web 规范定义的全局函数 [`structuredClone()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)，用于深度复制值，包括循环引用。

```ts
structuredClone(value: unknown, options?: {transfer?: Array<unknown>}): unknown;
```

```tsx
const original = {date: new Date(), tags: new Set(['a', 'b'])};
original.self = original;

const copy = structuredClone(original);
copy.date instanceof Date; // true
copy.self === copy; // true
```

---

# 参考

## 支持的值

- 原始值，包括 `bigint`（不包括 `symbol`）。
- `Boolean`、`Number` 和 `String` 包装对象，以及 `Date`。
- 普通对象和数组。只复制自身可枚举的字符串键属性，getter 会作为普通值复制。Symbol 键、原型和类方法不会复制。
- `Map`、`Set` 和 `RegExp`。
- `ArrayBuffer`、类型化数组和 `DataView`。
- `Error` 及其内置子类。

传入函数、`symbol` 或 `Promise`、`WeakMap` 等对象会抛出 `DataCloneError` [`DOMException`](https://developer.mozilla.org/en-US/docs/Web/API/DOMException)。

## 与 Web 规范的差异

:::note
`transfer` 选项会被接受但忽略：`ArrayBuffer` 等可转移对象会被复制而非移动，原对象不会解除关联。
:::
