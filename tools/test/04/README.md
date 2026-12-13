# test/ —— 仅用 Gist API 的加密博客

一套纯静态、零构建的博客前端：文章存在 Gist，目录存在一个索引 Gist，全部读写都走 `api.github.com`，不依赖 `gist.github.com` 和任何 `raw` 域名。

## 目录

```
test/
├── index.html        目录树 + 文章列表
├── read.html         阅读（解密、渲染、上下篇）
├── edit.html         写 / 改 / 删
├── setup.html        一次性初始化（生成密钥、创建索引 gist、输出 config.js）
├── README.md
└── assets/
    ├── config.js     站点配置（由 setup.html 生成）
    ├── pq.js         ML-KEM-768（FIPS 203，@noble/post-quantum 打包成 IIFE，离线可用）
    ├── crypto.js     PBKDF2 + AES-256-GCM + KEM/DEM 封装
    ├── gist.js       Gist API（ETag 缓存、304 免计费、速率显示）
    ├── store.js      索引与文章读写、分片
    ├── md.js         自带 Markdown 渲染（先转义再解析，无第三方依赖）
    ├── ui.js         弹窗、提示、格式化
    └── app.css
```

## 部署

1. 把整个 `test/` 目录放进仓库根目录，Pages 指向仓库根，访问 `https://<用户名>.github.io/test/`。
2. 所有引用都是相对路径（`assets/...`、`read.html?a=`），放在任意子目录都能跑；本地用 `python3 -m http.server` 预览即可，不需要构建。

## 初始化（只做一次）

打开 `/test/setup.html`：

1. **生成密钥对** —— 浏览器里生成 ML-KEM-768，公钥公开、私钥待包裹。
2. **设置内容密码** —— 用 PBKDF2-SHA256（600000 次）派生密钥，包住私钥，生成 `vault`。
3. **创建索引 gist** —— 填一个 classic token（只勾 `gist` 权限），页面会创建一个公开 gist，里面只有 `index.json`。
4. **生成 config.js** —— 复制/下载，覆盖 `assets/config.js`。

密码丢了没有任何找回途径，加密文章就永久打不开。请自己存好。

## 数据布局

索引 gist（一个）：

```json
{
  "v": 1,
  "site": { "title": "…", "updated": "…" },
  "books": [{ "id": "b_x", "title": "长篇小说", "order": 1,
              "volumes": [{ "id": "v_x", "title": "第一卷", "order": 1 }] }],
  "articles": {
    "a_x": { "gist": "<文章 gist id>", "title": "第一章", "date": "…",
             "book": "b_x", "volume": "v_x", "order": 1,
             "tags": ["小说"], "summary": "…", "locked": true, "hint": "…",
             "words": 1234, "parts": 1 }
  }
}
```

文章 gist（每篇一个）：

```
meta.json          标题、日期、加密参数
content.md         明文正文（未加密时）
content.b64        密文 base64（加密时）
content.b64.2 …    超过 40 万字符时自动分片
```

这样做的原因：Gist 没有目录，路径和元信息只能放索引；一篇文章一个 Gist，"取一篇"就真的只取一篇，不会把整站内容一起拉下来。

## 加密设计

```
密码 --PBKDF2-SHA256(600k)--> KEK --AES-256-GCM--> ML-KEM 私钥 sk
正文 --AES-256-GCM(随机 DEK)--> 密文
DEK  --ML-KEM-768 封装--> 共享密钥 --HKDF-SHA256--> 包裹密钥 --> wrapped
```

- 解密链：密码 → KEK → sk → 解封 DEK → 解正文。
- **换密码只重新包裹 sk**，几百篇加密文章一篇都不用动（`setup.html` 底部的「更换内容密码」）。
- 也支持给单篇设独立密码：那篇的 DEK 改用 PBKDF2 直接包裹，`wrap.mode = "pwd"`，和站点密码互不影响。
- 说明清楚边界：ML-KEM 抗的是"先存密文、等量子计算机成熟再解"这类攻击；真正决定强度的是密码熵和 600k 次迭代，弱密码一样会被离线爆破。

## 安全边界

| 项 | 处理方式 |
|---|---|
| GitHub token | 只放 `sessionStorage`，关标签页即失效；**不写 config.js、不进 cookie**；只在编辑页输入 |
| 已发布的文章 gist | 一律 **public**。加密文章里放的是密文，公开也无所谓；这样读者无需任何 token 就能阅读 |
| 索引 gist | public，标题/标签是明文（列表要能显示）。介意的话可以把索引挪进仓库或另行加密 |
| 正文 HTML | 先转义再渲染，`javascript:` / `data:` 链接被拦掉；不再出现旧版把标题拼进 innerHTML 的问题 |
| 旧版的坑 | 不再把 token 加密塞进 config（弱 KDF 一破就是全站写权限），不再把标题塞进文件名 |

## 限额与性能

- **单文件 1MB**：`GET /gists/:id` 对超过 1MB 的文件返回截断内容，而 raw 域名不可用，所以正文按 40 万字符自动分片，每片都远低于 1MB。
- **匿名 60 次/小时（按 IP）**：索引 3 分钟 TTL、正文 10 分钟 TTL；所有请求带 `If-None-Match`，**304 不计入配额**。编辑页填了 token 就是 5000 次/小时。
- 首页只发 1 个请求（索引），阅读一篇文章再发 1 个。

## 已知限制

- 没有全文检索，只能在标题/标签/摘要里搜。
- 文章是运行时从 API 取的，搜索引擎抓不到正文；想要 SEO 得加一步构建时预渲染。
- 索引的写入是"后写覆盖"，两个设备同时改目录可能互相盖掉，建议一次只在一个设备上改结构。
- 旧版（`YYYYMMDD…-Base62标题.md` 那种）的文章不会自动迁移，需要在新编辑器里重存一遍。
