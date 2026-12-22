---
id: global-TextDecoder
title: TextDecoder
---

Web 规范定义的全局 [`TextDecoder`](https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder) 类，用于将字节解码为字符串。

```tsx
const decoder = new TextDecoder();
decoder.decode(new Uint8Array([104, 195, 169, 121])); // 'héy'
```

---

# 参考

## 构造函数

```ts
new TextDecoder(label?: string, options?: {fatal?: boolean, ignoreBOM?: boolean});
```

`label` 默认为 `'utf-8'`。标签按 [Encoding Standard](https://encoding.spec.whatwg.org/#names-and-labels) 中的定义匹配，因此 `'utf8'`、`'latin1'` 或 `'ascii'` 等别名也可使用。

与浏览器不同，此处仅支持以下编码：

- `utf-8`
- `utf-16le`、`utf-16be`
- 单字节编码：`ibm866`、`iso-8859-2` 至 `iso-8859-8`、`iso-8859-8-i`、`iso-8859-10`、`iso-8859-13` 至 `iso-8859-16`、`koi8-r`、`koi8-u`、`macintosh`、`windows-874`、`windows-1250` 至 `windows-1258` 和 `x-mac-cyrillic`。标签 `'latin1'`、`'iso-8859-1'` 和 `'ascii'` 会映射到 `windows-1252`。

不支持 `shift_jis`、`euc-jp`、`euc-kr`、`gbk`、`gb18030`、`big5` 等多字节旧编码，也不支持 `x-user-defined`。使用不支持的标签会抛出 `RangeError`。

## 实例属性

### `encoding`

编码的标准化名称，例如标签 `'latin1'` 对应 `'windows-1252'`。

### `fatal`

为 `true` 时，无效输入会抛出 `TypeError`。默认值为 `false`，此时无效字节会替换为 U+FFFD。

### `ignoreBOM`

为 `true` 时，输出会保留开头的字节顺序标记。默认值为 `false`，标记会被移除。

## 实例方法

### `decode()`

```ts
decode(
  input?: ArrayBuffer | ArrayBufferView,
  options?: {stream?: boolean},
): string;
```

解码 `input`（`ArrayBuffer`、类型化数组或 `DataView`）。设置 `{stream: true}` 时，末尾不完整的多字节序列会保留，并由下一次 `decode()` 调用补全。
