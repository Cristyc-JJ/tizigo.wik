# V2.0 构建与自动化验收结果

| 命令 | 状态 | 输出摘要 |
|---|---|---|
| \`npm.cmd run check\` | ✅ 通过 | 扫描 **86** 页，**0** 重复 Title / Description / 正文 |
| \`npm.cmd run build\` | ✅ 通过 | VitePress SSG **6.08s** 完成，生成 Sitemap / RSS（50 条）/ Robots / Pagefind（86 页、9,429 词） |
| \`npm.cmd run audit\` | ✅ 通过 | **86/86** Canonical、**86/86** JSON-LD、**0** 警告、**0** 死链 |
| \`node scripts/v2-cross-site-check.mjs\` | ✅ 通过 | 7 个目标站全部 200 可访问，首页 2-gram Jaccard 相似度 **10.1%–13.0%** |
| \`node scripts/v2-inventory.mjs\` | ✅ 通过 | 全站有效纯中文总字符 **19,407**（如实统计，不虚报） |
