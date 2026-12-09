# 机场品牌数据库维护指南

`src/data/airports/` 是「梯子星球 TIZI PLANET」的动态可扩展机场品牌数据库。

## 如何新增或发布品牌

1. 打开 `src/data/airports/brands.ts`。
2. 编辑现有槽位或向 `AIRPORT_BRANDS` 数组末尾追加新的 `AirportBrand` 对象：
   - 填写 `id`、`slug`、`name`、`introduction`、`officialUrl`、`registerUrl`、`logo`（放到 `public/logos/` 下）。
   - 填写 `plans` 数组（展示时自动按 `月付 → 季付 → 半年付 → 年付 → 一次性` 排序）。
   - 填写 `routeTypes`、`protocols`、`supportedClients`、`regions`、`source`、`lastVerified`。
   - 将 `status` 设置为 `'published'`。
3. 如需调整推荐排序或首页主推品牌，编辑 `src/data/airports/ranking.ts` 中的 `featuredIds` 与 `manualOrder`。
4. 执行 `npm run build`，以下内容会自动生成：
   - `/brands/<slug>/` 独立品牌档案页
   - `/brands/` 品牌索引与多维筛选
   - 首页「精选机场品牌」区块
   - `/airport-ranking/` 与 `/airport-pricing/` 对应品牌入口
   - XML Sitemap 与 Pagefind 搜索索引
