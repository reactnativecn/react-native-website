---
id: appregistry
title: AppRegistry
---

<div className="banner-native-code-required">
  <h3>适用于包含原生代码的项目</h3>
  <p>在 Expo 托管工作流中，<code>AppRegistry</code> 只注册一个入口组件。注册由框架自动处理，也可通过 <a href="https://docs.expo.dev/versions/latest/sdk/expo/#registerrootcomponentcomponent">registerRootComponent</a> 完成，无需直接调用此 API。</p>
</div>

`AppRegistry` 是运行所有 React Native 应用程序的 JS 入口点。应用程序根组件应使用“AppRegistry.registerComponent”注册自身，然后本机系统可以加载应用程序的捆绑包，然后在准备就绪时通过调用“AppRegistry.runApplication”实际运行该应用程序。

```tsx
import {Text, AppRegistry} from 'react-native';

const App = () => (
  <View>
    <Text>App1</Text>
  </View>
);

AppRegistry.registerComponent('Appname', () => App);
```

要在视图被销毁时“停止”应用程序，请使用传递到“runApplication”的标签调用“AppRegistry.unmountApplicationComponentAtRootTag”。这些应该始终成对使用。

`AppRegistry` 应该在 `require` 序列的早期被调用，以确保在需要其他模块之前已经设置好 JS 执行环境。

---

# 参考

## 方法

### `getAppKeys()`

```tsx
static getAppKeys(): string[];
```

返回一个字符串数组。

---

### `getRegistry()`

```tsx
static getRegistry(): {sections: string[]; runnables: Runnable[]};
```

返回一个 [Registry](appregistry#registry) 对象。

---

### `getRunnable()`

```tsx
static getRunnable(appKey: string): : Runnable | undefined;
```

返回一个 [Runnable](appregistry#runnable) 对象。

**参数：**

| 名称                                                    | 类型   |
| ------------------------------------------------------- | ------ |
| appKey <div className="label basic required">必需</div> | 字符串 |

---

### `getSectionKeys()`

```tsx
static getSectionKeys(): string[];
```

返回一个字符串数组。

---

### `getSections()`

```tsx
static getSections(): Record<string, Runnable>;
```

返回一个 [Runnables](appregistry#runnables) 对象。

---

### `registerCancellableHeadlessTask()`

```tsx
static registerCancellableHeadlessTask(
  taskKey: string,
  taskProvider: TaskProvider,
  taskCancelProvider: TaskCancelProvider,
);
```

注册一个可以取消的无头任务。无头任务是在没有 UI 的情况下运行的一段代码。

**参数：**

| 名称                                                                                | 类型                                                 | 描述                                                                                                                            |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `taskKey`<br/><div className="label basic required two-lines">必填</div>            | `string`                                             | 调用 `startHeadlessTask` 时使用的任务实例原生 ID。                                                                              |
| `taskProvider`<br/><div className="label basic required two-lines">必填</div>       | [TaskProvider](appregistry#taskprovider)             | 返回 Promise 的函数，接收原生端传入的数据作为唯一参数。Promise 完成或被拒绝时，原生端会收到通知，并可能销毁 JavaScript 上下文。 |
| `taskCancelProvider`<br/><div className="label basic required two-lines">必填</div> | [TaskCancelProvider](appregistry#taskcancelprovider) | 无参数、无返回值的函数。收到取消请求时，`taskProvider` 中正在运行的函数应尽快结束并返回。                                       |

---

### `注册组件()`

```tsx
static registerComponent(
  appKey: string,
  componentProvider: ComponentProvider,
  rootConfigOrDeprecatedSection?: RootConfig | boolean,
): string;
```

为给定的 app key 注册根组件。原生系统随后可以使用相同的 key 调用 `runApplication` 来运行应用。

**参数：**

| 名称                                                               | 类型                                          | 描述                                                    |
| ------------------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------------- |
| appKey <div className="label basic required">必需</div>            | 字符串                                        | 用于运行应用的 key。                                    |
| componentProvider <div className="label basic required">必需</div> | 组件提供者                                    | 返回根组件的函数。                                      |
| rootConfigOrDeprecatedSection                                      | [RootConfig](appregistry#rootconfig) 或布尔值 | 创建该应用 React 根节点的选项；未提供的选项使用默认值。 |

例如，将未捕获的渲染错误发送到自定义错误报告服务：

```tsx
AppRegistry.registerComponent('Appname', () => App, {
  onUncaughtError(error, errorInfo) {
    reportError(error, errorInfo.componentStack);
  },
});
```

:::warning[已弃用]
将布尔值作为第三个参数来注册 section 已弃用，并会输出警告。请改用 [`registerSection()`](appregistry#registersection)。
:::

---

### `registerConfig()`

```tsx
static registerConfig(config: AppConfig[]);
```

**参数：**

| 名称                                                    | 类型                                    |
| ------------------------------------------------------- | --------------------------------------- |
| config <div className="label basic required">必需</div> | [应用程序配置](appregistry#appconfig)[] |

---

### `registerHeadlessTask()`

```tsx
static registerHeadlessTask(
  taskKey: string,
  taskProvider: TaskProvider,
);
```

注册无头任务。无头任务是在没有 UI 的情况下运行的一段代码。

这是一种在应用程序处于后台时在 JavaScript 中运行任务的方法。例如，它可用于同步新数据、处理推送通知或播放音乐。

**参数：**

| 名称                                                      | 类型                                     | 描述                                                                                                                                            |
| --------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| taskKey <div className="标签基本必填两行">必填</div>      | 字符串                                   | 调用 startHeadlessTask 时使用的此任务实例的本机 ID。                                                                                            |
| taskProvider <div className="标签基本必填两行">必填</div> | [任务提供程序](appregistry#taskprovider) | 一个承诺返回函数，将从本机端传递的一些数据作为唯一的参数。当 Promise 被解决或拒绝时，本机端会收到此事件的通知，并且它可能会决定销毁 JS 上下文。 |

---

### `registerRunnable()`

```tsx
static registerRunnable(appKey: string, func: Runnable): string;
```

**参数：**

| 名称                                                    | 类型   |
| ------------------------------------------------------- | ------ |
| appKey <div className="label basic required">必需</div> | 字符串 |
| 运行 <div className="label basic required">必需</div>   | 功能   |

---

### `registerSection()`

```tsx
static registerSection(
  appKey: string,
  component: ComponentProvider,
  renderRootOptions?: RootConfig,
);
```

**参数：**

| 名称                                                    | 类型                                 |
| ------------------------------------------------------- | ------------------------------------ |
| appKey <div className="label basic required">必需</div> | 字符串                               |
| 组件 <div className="label basic required">必需</div>   | 组件提供者                           |
| renderRootOptions                                       | [RootConfig](appregistry#rootconfig) |

---

### `runApplication()`

```tsx
static runApplication(appKey: string, appParameters: any): void;
```

加载 JavaScript 包并运行应用程序。

**参数：**

| 名称                                                           | 类型   |
| -------------------------------------------------------------- | ------ |
| appKey <div className="label basic required">必需</div>        | 字符串 |
| appParameters <div className="label basic required">必需</div> | 任何   |

---

### `setComponentProviderInstrumentationHook()`

```tsx
static setComponentProviderInstrumentationHook(
  hook: ComponentProviderInstrumentationHook,
);
```

**参数：**

| 名称                                                  | 类型 |
| ----------------------------------------------------- | ---- |
| hook <div className="label basic required">必需</div> | 功能 |

有效的“hook”函数接受以下参数作为参数：

| 名称                                                                     | 类型       |
| ------------------------------------------------------------------------ | ---------- |
| 组件 <div className="label basic required">必需</div>                    | 组件提供者 |
| scopedPerformanceLogger <div className="label basic required">必需</div> | 性能记录器 |

该函数还必须返回一个 React 组件。

---

### `setWrapperComponentProvider()`

```tsx
static setWrapperComponentProvider(
  provider: WrapperComponentProvider,
);
```

**参数：**

| 名称                                                    | 类型       |
| ------------------------------------------------------- | ---------- |
| 提供者 <div className="label basic required">必需</div> | 组件提供者 |

---

### `startHeadlessTask()`

```tsx
static startHeadlessTask(
  taskId: number,
  taskKey: string,
  data: any,
);
```

仅从本机代码调用。启动无头任务。

**参数：**

| 名称                                                     | 类型   | 描述                                      |
| -------------------------------------------------------- | ------ | ----------------------------------------- |
| taskId <div className="label basic required">必填</div>  | 数量   | 此任务实例的本机 ID，用于跟踪其执行情况。 |
| taskKey <div className="label basic required">必填</div> | 字符串 | 任务启动的关键。                          |
| data <div className="label basic required">必填</div>    | 任何   | 要传递给任务的数据。                      |

---

### `unmountApplicationComponentAtRootTag()`

```tsx
static unmountApplicationComponentAtRootTag(rootTag: number);
```

当视图应该被销毁时停止应用程序。

**参数：**

| 名称                                                     | 类型 |
| -------------------------------------------------------- | ---- |
| rootTag <div className="label basic required">必需</div> | 数量 |

## 类型定义

### 应用程序配置

`registerConfig` 方法的应用程序配置。

| 类型 |
| ---- |
| 对象 |

**特性：**

| 名称                                                    | 类型                                 |
| ------------------------------------------------------- | ------------------------------------ |
| appKey <div className="label basic required">必需</div> | 字符串                               |
| 组件                                                    | 组件提供者                           |
| 运行                                                    | 功能                                 |
| 部分                                                    | 布尔                                 |
| renderRootOptions                                       | [RootConfig](appregistry#rootconfig) |

:::note
每个配置都应设置 `component` 或 `run` 函数。`renderRootOptions` 仅适用于设置了 `component` 的配置。
:::

### RootConfig

React Native 运行已注册组件时创建的 React 根节点选项。它们对应 React [`createRoot`](https://react.dev/reference/react-dom/client/createRoot#parameters) 的 `identifierPrefix` 和错误处理选项。未提供的选项会使用 React Native 默认值。

| 类型 |
| ---- |
| 对象 |

**属性：**

| 名称               | 类型   | 描述                                                                                                                           |
| ------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------ |
| onUncaughtError    | 函数   | 未被错误边界捕获的错误发生时调用，参数包含错误和 `componentStack`。默认情况下，React Native 会将错误报告为致命异常。           |
| onCaughtError      | 函数   | 错误边界捕获错误时调用，参数包含错误、`componentStack` 和 `errorBoundary`。默认情况下，React Native 会将错误报告为非致命异常。 |
| onRecoverableError | 函数   | React 自动从错误中恢复时调用，参数包含错误和 `componentStack`。默认情况下，React Native 会将错误记录为警告。                   |
| identifierPrefix   | 字符串 | 为 [`useId`](https://react.dev/reference/react/useId) 生成的 ID 添加前缀。多个根同时运行时可用它避免 ID 冲突。默认为空字符串。 |

:::note
自定义处理函数会替换默认处理函数。例如，提供 `onUncaughtError` 后，React Native 不再将未捕获错误报告为致命异常，因此它们不会显示在 LogBox 中。请在自定义处理函数中负责报告错误。
:::

### 注册表

| 类型 |
| ---- |
| 对象 |

**特性：**

| 名称     | 类型                                   |
| -------- | -------------------------------------- |
| 运行程序 | [Runnables](appregistry#runnable) 数组 |
| 部分     | 字符串数组                             |

### 可运行

| 类型 |
| ---- |
| 对象 |

**特性：**

| 名称 | 类型       |
| ---- | ---------- |
| 组件 | 组件提供者 |
| 运行 | 功能       |

### 可运行的

键为 `appKey` 且值类型为 [`Runnable`](appregistry#runnable) 的对象。

| 类型 |
| ---- |
| 对象 |

### 任务

“Task”是一个函数，它接受任何数据作为参数并返回一个解析为“undefined”的 Promise。

| 类型 |
| ---- |
| 功能 |

### 任务取消器

“TaskCanceller”是一个不接受参数并返回 void 的函数。

| 类型 |
| ---- |
| 功能 |

### 任务取消提供者

有效的 `TaskCancelProvider` 是一个返回 [`TaskCanceller`](appregistry#taskcanceller) 的函数。

| 类型 |
| ---- |
| 功能 |

### 任务提供者

有效的 `TaskProvider` 是一个返回 [`Task`](appregistry#task) 的函数。

| 类型 |
| ---- |
| 功能 |
