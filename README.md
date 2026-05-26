# 微信小程序漏洞情报平台

本项目根据 `req.md` 和 `design.md` 生成，包含微信小程序原生前端和 Node.js / NestJS 后端。

## 目录

```text
vulninfo
├── miniprogram   微信小程序原生项目
├── server        NestJS 后端项目
├── req.md        需求文档
└── design.md     详细设计文档
```

## 后端本地启动

```bash
cd server
npm install
copy .env.example .env
npm run dev
```

启动后访问：

```text
http://localhost:3000/api/v1/health
```

## 小程序本地运行

1. 打开微信开发者工具。
2. 导入项目根目录 `vulninfo`，工具会根据根目录 `project.config.json` 自动识别 `miniprogram` 为小程序目录。也可以直接导入 `miniprogram` 目录。
3. 使用测试号或游客 appid。
4. 在开发者工具中开启“不校验合法域名、web-view、TLS 版本以及 HTTPS 证书”。
5. 确认 `miniprogram/utils/config.js` 中 `apiBaseUrl` 为 `http://localhost:3000`。
6. 编译运行。

## 手机真机预览

1. 电脑和手机连接同一局域网。
2. 后端通过 `npm run dev` 启动，默认监听 `0.0.0.0:3000`。
3. 将 `miniprogram/utils/config.js` 中 `ENV` 改为 `lan`。
4. 将 `hosts.lan` 改为电脑局域网 IP，例如 `http://192.168.1.20:3000`。
5. 在微信开发者工具中点击预览，手机微信扫码访问。

## 当前实现范围

- 微信小程序原生页面：首页、漏洞列表、漏洞详情、搜索、收藏、订阅、我的。
- NestJS API：健康检查、微信登录、漏洞列表、漏洞详情、PoC 摘要、搜索、收藏、订阅。
- 管理 API：漏洞管理、PoC 来源、PoC 内容、PoC 审核、采集任务模拟。
- 模拟数据：包含 GitHub、微信公众号、微博来源的 PoC 漏洞情报。

## 说明

MVP 阶段使用内存模拟数据，便于本地演示。后续替换为数据库、真实 GitHub API、合规微信公众号和微博采集服务。
