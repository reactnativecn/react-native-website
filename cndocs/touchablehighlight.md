---
id: touchablehighlight
title: '🗑️ TouchableHighlight'
---

:::warning[已弃用]
`TouchableHighlight` 已弃用。请改用 [Pressable](pressable.md)。
:::

本组件用于封装视图，使其可以正确响应触摸操作。按下时，被封装视图的不透明度会降低，透出底色，使视图变暗或染上底色。

组件通过将子节点包裹在新的 `View` 中来实现底色，这可能影响布局。如果用法不当，例如没有将被封装视图的 `backgroundColor` 明确设为不透明的颜色，还可能出现意外的视觉效果。

注意`TouchableHighlight`只支持一个子节点（不能没有子节点也不能多于一个）。如果你希望包含多个子组件，可以用一个 View 来包装它们。

```tsx
function MyComponent(props: MyComponentProps) {
  return (
    <View {...props} style={{flex: 1, backgroundColor: '#fff'}}>
      <Text>My Component</Text>
    </View>
  );
}

<TouchableHighlight
  activeOpacity={0.6}
  underlayColor="#DDDDDD"
  onPress={() => alert('Pressed!')}>
  <MyComponent />
</TouchableHighlight>;
```

## 示例

```SnackPlayer name=TouchableHighlight%20Example
import {useState} from 'react';
import {StyleSheet, Text, TouchableHighlight, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const TouchableHighlightExample = () => {
  const [count, setCount] = useState(0);
  const onPress = () => setCount(count + 1);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <TouchableHighlight onPress={onPress}>
          <View style={styles.button}>
            <Text>Touch Here</Text>
          </View>
        </TouchableHighlight>
        <View style={styles.countContainer}>
          <Text style={styles.countText}>{count || null}</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
  },
  countContainer: {
    alignItems: 'center',
    padding: 10,
  },
  countText: {
    color: '#FF00FF',
  },
});

export default TouchableHighlightExample;
```

---

# 文档

## Props

### [TouchableWithoutFeedback Props](touchablewithoutfeedback.md#props)

继承所有的 [TouchableWithoutFeedback Props](touchablewithoutfeedback.md#props).

---

### `activeOpacity`

指定封装的视图在被触摸操作激活时以多少不透明度显示（0 到 1 之间，默认值为 0.85）。需要设置`underlayColor`。

| 类型   |
| ------ |
| number |

---

### `onHideUnderlay`

底层的颜色被隐藏的时候调用。

| 类型     |
| -------- |
| function |

---

### `onShowUnderlay`

当底层的颜色被显示的时候调用。

|| 类型 |
|| -------- |
|| function |

---

### `ref`

一个 ref 设置器，在组件挂载时会被分配一个[元素节点](element-nodes)。

---

### `style`

| 类型       |
| ---------- |
| View.style |

---

### `underlayColor`

有触摸操作时显示出来的底层的颜色。

| 类型               |
| ------------------ |
| [color](colors.md) |

---

### `nextFocusDown` <div className="label android">Android</div>

TV 平台上向下选择焦点 (请参考 [View](view.md) 组件的文档).

| 类型   |
| ------ |
| number |

---

### `nextFocusForward` <div className="label android">Android</div>

TV 平台上向前选择焦点 (请参考 [View](view.md) 组件的文档).

| 类型   |
| ------ |
| number |

---

### `nextFocusLeft` <div className="label android">Android</div>

TV 平台上向左选择焦点 (请参考 [View](view.md) 组件的文档).

| 类型   |
| ------ |
| number |

---

### `nextFocusRight` <div className="label android">Android</div>

TV 平台上向右选择焦点 (请参考 [View](view.md) 组件的文档).

| 类型   |
| ------ |
| number |

---

### `nextFocusUp` <div className="label android">Android</div>

TV 平台上向上选择焦点 (请参考 [View](view.md) 组件的文档).

| 类型   |
| ------ |
| number |

---

### `testOnly_pressed`

用于做快照测试。

| 类型 |
| ---- |
| bool |
