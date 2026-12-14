---
id: settings
title: Settings
---

`Settings` 封装了 [`NSUserDefaults`](https://developer.apple.com/documentation/foundation/nsuserdefaults)。这是仅在 iOS 上可用的持久键值存储。

## 示例

```SnackPlayer name=Settings%20Example&supportedPlatforms=ios&ext=tsx
import {useState} from 'react';
import {Button, Settings, StyleSheet, Text} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const [data, setData] = useState(() => Settings.get<string>('data'));

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text>Stored value:</Text>
        <Text style={styles.value}>{data}</Text>
        <Button
          onPress={() => {
            Settings.set({data: 'React'});
            setData(Settings.get('data'));
          }}
          title="Store 'React'"
        />
        <Button
          onPress={() => {
            Settings.set({data: 'Native'});
            setData(Settings.get('data'));
          }}
          title="Store 'Native'"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  value: {
    fontSize: 24,
    marginVertical: 12,
  },
});

export default App;
```

---

# Reference

## Methods

### `clearWatch()`

```tsx
static clearWatch(watchId: number);
```

`watchId` 是调用 `watchKeys()` 建立订阅时返回的数字标识符。

---

### `get()`

```tsx
static get(key: string): any;
```

获取 `NSUserDefaults` 中与给定 `key` 对应的当前值。

---

### `set()`

```tsx
static set(settings: Record<string, any>);
```

在 `NSUserDefaults` 中设置一个或多个值。

---

### `watchKeys()`

```tsx
static watchKeys(keys: string | array<string>, callback: () => void): number;
```

订阅 `NSUserDefaults` 的变更。当 `keys` 中任意键对应的值发生变化时，调用 `callback`。返回数字标识符 `watchId`，可传给 `clearWatch()` 取消订阅。

:::note
`watchKeys()` 仅在 React Native 代码之外修改设置值时触发回调，会忽略内部的 `set()` 调用。
:::
