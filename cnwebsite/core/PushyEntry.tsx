import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Admonition from '@theme/Admonition';

// 中文网文档中所有 Pushy 热更新教程入口的文案与链接都集中在这里。
// 整体下线时让组件返回 null 即可，无需逐页修改文档（含 versioned_docs 快照）。

const PUSHY_DOCS = 'https://pushy.reactnative.cn/docs';

type Entry = {
  /** 教程路径，可带 #锚点 */
  path: string;
  linkText: string;
  text: ReactNode;
};

const entries = {
  'publishing-to-app-store': {
    path: 'publish',
    linkText: '发布热更新教程',
    text: '应用上架后，如果只改动了 JavaScript 代码或其引用的图片等资源，可以通过热更新下发，不必重新归档上传；改动原生代码或配置则仍需提交新版本。热更新要以实际上架的安装包为基准，请保留好导出的 ipa 文件。',
  },
  'signed-apk-android': {
    path: 'android-channels-and-aab',
    linkText: 'Android 多渠道打包与 AAB 热更新',
    text: '如果你既要向 Google Play 提交 AAB，又要向国内应用市场分发多个渠道的 APK，并且打算使用热更新，建议在打包前先规划好渠道方案，避免每个渠道包都要单独编译和上传。',
  },
  upgrading: {
    path: 'new-architecture#升级-react-native-版本后可以直接发热更新吗',
    linkText: '升级 React Native 后如何继续热更新',
    text: '升级 React Native 属于原生层变更，不能通过热更新下发给已安装旧版本的用户。如果你的应用接入了热更新，升级后需要提高原生版本号、重新打包上架，再针对新的安装包发布热更新。',
  },
  hermes: {
    path: 'intro#-实测数据针对-hermes-深度优化的增量算法',
    linkText: 'Hermes 字节码增量更新的原理与实测数据',
    text: '如果你的应用使用热更新，需要注意 Hermes 每次编译都会重排字符串表，只改一行 JavaScript 也可能让字节码出现大量差异，使普通二进制增量包明显变大。',
  },
  'out-of-tree-platforms': {
    path: 'harmony',
    linkText: '鸿蒙 React Native 热更新教程',
    text: '如果你正在用 React Native OpenHarmony 适配鸿蒙（HarmonyOS NEXT），并希望在鸿蒙上也能热更新 JavaScript 代码，可以参考从原生配置到发布的完整步骤。',
  },
} satisfies Record<string, Entry>;

type Props = {
  /** 所在文档的 id，同时用作 utm_campaign */
  page: keyof typeof entries;
};

export default function PushyEntry({page}: Props) {
  const {path, linkText, text} = entries[page];
  const [pathname, hash] = path.split('#');
  const href =
    `${PUSHY_DOCS}/${pathname}?utm_source=reactnative.cn&utm_medium=docs&utm_campaign=${page}` +
    (hash ? `#${encodeURIComponent(hash)}` : '');

  return (
    <Admonition type="note" title="中文网补充：热更新">
      <p>
        {text}详见<Link href={href}>{linkText}</Link>。
      </p>
      <p>
        <small>
          Pushy 热更新由 React Native 中文网团队开发和运营，并非 React Native
          官方服务。
        </small>
      </p>
    </Admonition>
  );
}
