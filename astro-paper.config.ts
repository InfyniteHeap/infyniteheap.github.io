import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://infyniteheap.github.io/",
    title: "InfyniteHeap 的个人博客",
    description: "这里是我的个人博客，我会在此分享各种好玩的东西（确信）。",
    author: "InfyniteHeap",
    profile: undefined,
    ogImage: "default-og.jpg",
    lang: "zh",
    timezone: "Asia/Shanghai",
    dir: "auto",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/InfyniteHeap",
      linkTitle: "GitHub",
    },
    {
      name: "mail",
      url: "mailto:infyniteheap1123@outlook.com",
      linkTitle: "发送邮件",
    },
  ],
  shareLinks: [
    {
      name: "wechat",
      url: "",
      linkTitle: "分享到微信",
      action: "wechat",
    },
    {
      name: "qq",
      url: "https://connect.qq.com/widget/shareqq/index.html?url={url}&title={title}",
      linkTitle: "分享到 QQ",
    },
    {
      name: "weibo",
      url: "https://service.weibo.com/share/share.php?url={url}&title={title}",
      linkTitle: "分享到微博",
    },
    {
      name: "douban",
      url: "https://www.douban.com/share/service?href={url}&name={title}",
      linkTitle: "分享到豆瓣",
    },
  ],
});
