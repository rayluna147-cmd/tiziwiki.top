/**
 * IndexNow URL 主动推送脚本（面向 Bing 等支持 IndexNow 的搜索引擎）
 *
 * 使用方法：
 * 1. 生成 32 位十六进制密钥，并在 public/<KEY>.txt 中写入相同密钥内容。
 * 2. 将站点部署上线，确保 https://tiziwiki.top/<KEY>.txt 可公开访问。
 * 3. 执行：INDEXNOW_KEY=<KEY> npm run indexnow -- https://tiziwiki.top/ https://tiziwiki.top/airport-recommendations/
 *
 * 注意：未配置真实密钥时本脚本不会伪造推送成功结果；搜索引擎返回 200/202 仅代表收到通知，不代表已收录。
 */

const key = process.env.INDEXNOW_KEY;
const host = 'tiziwiki.top';
const urls = process.argv.slice(2);

if (!key) {
  console.error('[IndexNow] 未检测到环境变量 INDEXNOW_KEY，已中止提交。');
  process.exit(1);
}

if (urls.length === 0) {
  console.error('[IndexNow] 请在命令末尾传入至少一个完整的 https://tiziwiki.top/... URL。');
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`[IndexNow] HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  const text = await res.text();
  console.error(text);
  process.exit(1);
}
