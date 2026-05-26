# 测试与一致性检查报告

## 1. 检查范围

- 需求文档：`req.md`
- 详细设计：`design.md`
- 微信小程序原生前端：`miniprogram`
- NestJS 后端：`server`

## 2. 需求一致性结论

| 需求项 | 当前实现 | 结论 |
| --- | --- | --- |
| 前端使用微信小程序原生框架 | 使用 WXML、WXSS、JavaScript、JSON，包含 `app.js`、`app.json`、`pages`、`components`、`utils` | 通过 |
| 后端使用 Node.js / NestJS | `server` 使用 NestJS 11，模块化组织 | 通过 |
| 本地可运行 | 后端支持 `npm run dev` / `npm run build`，小程序可导入微信开发者工具 | 通过 |
| 小程序接口路径 `/api/v1/...` | 已按 `/api/v1/health`、`/api/v1/vulnerabilities` 等实现 | 通过 |
| 管理接口路径 `/admin/v1/...` | 已修正为不带 `/api` 前缀，例如 `/admin/v1/poc-sources` | 通过 |
| 微信公众号、微博、GitHub PoC 情报 | 模拟数据包含三类来源，PoC 来源管理接口覆盖三类来源 | MVP 通过 |
| PoC 摘要展示 | `/api/v1/vulnerabilities/{id}/poc` 返回 PoC 状态、来源、摘要、GitHub 仓库信息 | 通过 |
| 高风险 PoC 不默认公开完整内容 | 普通用户接口不返回 `poc_content`，仅授权角色和展示级别允许时返回 | 通过 |
| 无 CVE 漏洞采集 | 无 CVE 但包含 PoC / payload 的漏洞生成平台内部编号并入库 | 通过 |
| payload 采集与保护 | 接口返回 payload 摘要，不向普通用户返回完整 `payload_content` | 通过 |
| 搜索、筛选、收藏、订阅 | 已实现小程序页面与后端 API | 通过 |
| 采集任务 | 当前为模拟采集任务，真实平台采集待后续接入合规 API | MVP 通过 |

## 3. 修正项

本次检查中发现并修正：

- 原后端使用全局 `/api` 前缀，导致管理接口变为 `/api/admin/v1/...`。已改为公共接口显式声明 `/api/v1/...`，管理接口保持 `/admin/v1/...`。
- PoC 服务层原先会保留 `content: undefined` 字段。已改为普通用户响应对象中完全不包含 `content` 字段。
- 默认 `npm test` 原先只运行单元测试。已改为同时匹配单元测试和集成测试。

## 4. 测试结果

### 4.1 后端构建

```text
npm run build
```

结果：通过。

### 4.2 后端单元测试

```text
npm run test:unit
```

结果：通过，6 个测试全部通过。

覆盖点：

- GitHub 来源和公开 PoC 筛选。
- 漏洞详情聚合影响产品与参考链接。
- 游客用户不暴露完整 PoC 内容。
- 授权角色在允许展示级别下可查看完整 PoC。
- 收藏新增、列表、删除流程。
- 不存在漏洞的异常处理。

### 4.3 后端集成测试

```text
npm run test:e2e
```

结果：通过，9 个测试全部通过。

覆盖点：

- `GET /api/v1/health`
- `GET /api/v1/vulnerabilities`
- `GET /api/v1/vulnerabilities/{id}`
- `GET /api/v1/vulnerabilities/{id}/poc`
- `GET /api/v1/search`
- 无 CVE + payload 漏洞筛选。
- payload 摘要展示和完整 payload 隐藏。
- 收藏新增、查询、删除。
- 管理接口 `/admin/v1/poc-sources`。
- 错误路径 `/api/admin/v1/poc-sources` 返回 404。
- PoC 审核。
- 模拟采集任务。

### 4.4 完整测试

```text
npm test
```

结果：通过，2 个测试套件、21 个测试全部通过。

### 4.5 依赖安全审计

```text
npm audit
```

结果：通过，0 个漏洞。

### 4.6 小程序静态校验

检查项：

- 所有小程序 JavaScript 文件通过 `node --check`。
- 所有小程序 JSON 配置文件可被正确解析。
- 小程序请求封装使用 `wx.request`。
- API 地址支持 `localhost` 与局域网 IP 切换。

结果：通过。

## 5. 当前限制

- 微信公众号和微博采集当前按详细设计的 MVP 策略实现为模拟数据和管理来源配置，未接入真实平台采集。
- GitHub 真实 API 采集尚未接入，目前为模拟采集任务和模拟 PoC 数据。
- 小程序最终编译和真机 UI 验证需要在微信开发者工具中执行。
- 数据存储当前为内存模拟数据，重启后收藏、订阅、审核变更会丢失；后续应接入数据库。

## 6. 本地服务状态

当前后端已启动：

```text
http://localhost:3000
PID: 27620
```

抽测结果：

- `GET /api/v1/health` 返回 `code = 0`。
- `GET /admin/v1/poc-sources` 返回 3 个 PoC 情报源。
- `GET /api/v1/vulnerabilities?hasCve=false&payloadDetected=true` 返回 1 条无 CVE + payload 漏洞，内部编号为 `VULN-2026-0006`。
