import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://infyniteheap.github.io/",
    title: "InfyniteHeap 的个人博客",
    description: "这里是 InfyniteHeap 的个人博客，在此分享各种好玩的东西（确信）。",
    author: "InfyniteHeap",
    profile: undefined,
    // No static file: with dynamicOgImage enabled this falls back to /og.png.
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
  shareLinks: [],
});
