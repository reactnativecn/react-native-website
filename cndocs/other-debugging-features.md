---
id: other-debugging-features
title: 其他调试功能
---

import Tabs from '@theme/Tabs'; import TabItem from '@theme/TabItem'; import constants from '@site/core/TabsConstants';

本页介绍其他调试功能和传统的 JavaScript 调试方法。对于新建的 React Native 应用，建议使用 [React Native DevTools](./react-native-devtools)。

## 性能监视器

在 Android 和 iOS 上，开发时可以在开发者菜单中选择 **Perf Monitor**，打开或关闭应用内的性能浮层。详情请参阅[性能概览](./performance.md)。

![iOS 和 Android 上的性能监视器浮层](/docs/assets/debugging-performance-monitor.jpg)

:::info
性能监视器在应用内运行，测量结果仅供参考。如需准确的性能数据，请使用 Android Studio 或 Xcode 的原生工具。
:::

## Safari 开发者工具（直接调试 JSC）

当你的应用使用 [JavaScriptCore](https://trac.webkit.org/wiki/JavaScriptCore)（JSC）作为运行时环境时，可以使用 Safari 来调试应用的 iOS 版本。

1. **仅适用于物理设备**：打开"设置"应用，导航到 Safari > 高级，确保"Web 检查器"已打开。
2. 在 Mac 上，打开 Safari 并启用"开发"菜单。可以在 Safari > 设置... 下找到，然后选择"高级"选项卡，再勾选"显示面向 Web 开发者的功能"。
3. 在"开发"菜单下找到你的设备，并从子菜单中选择"JSContext"项。这将打开 Safari 的 Web 检查器，其中包括类似于 Chrome 开发者工具的控制台和源代码面板。

![打开 Safari Web 检查器](/docs/assets/debugging-safari-developer-tools.jpg)

:::tip
虽然默认情况下可能没有启用 Source Map，但你可以参考[这篇指南](https://blog.nparashuram.com/2019/10/debugging-react-native-ios-apps-with.html)或者[视频](https://www.youtube.com/watch?v=GrGqIIz51k4)，了解如何启用它们，并在源代码的正确位置设置断点。
:::

:::tip
每次应用重新加载时，都会创建一个新的 JSContext。勾选"Automatically Show Web Inspectors for JSContexts"可以省去你手动选择最新 JSContext 的麻烦。
:::
