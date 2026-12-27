<div align="center">

# Panel Marketplace

**Official Tool-Pack & Extension Registry for [Panel](https://github.com/lqqai/Panel)**

![Plugins](https://img.shields.io/badge/plugins-14_official-0b0b0c?style=flat-square)
![Schema](https://img.shields.io/badge/schema-v1-2563eb?style=flat-square)
![Signing](https://img.shields.io/badge/integrity-Ed25519%20%2B%20SHA256-059669?style=flat-square)
![License](https://img.shields.io/badge/license-Apache--2.0-52525b?style=flat-square)
[![Panel](https://img.shields.io/badge/host-lqqai%2FPanel-18181b?style=flat-square&logo=github)](https://github.com/lqqai/Panel)

</div>

---

## 订阅源地址 / Registry Index

Panel 默认内置并自动同步此官方市场索引；你也可在 **「设置 → 插件 → 工具包市场 → 市场源」** 中添加第三方或私有源：

```text
https://raw.githubusercontent.com/lqqai/panel-marketplace/main/index.json
```

## 首批官方工具包 / Official Catalog (14)

| 分类 | ID | 名称 | 类型 | 简介 |
| --- | --- | --- | --- | --- |
| 网络诊断 | `nexttrace` | NextTrace | `tool-pack` | 三网去/回程 ASN 可视化路由追踪 |
| 网络诊断 | `ecs-bench` | 融合怪 (Go) | `tool-pack` | CPU/磁盘/三网/流媒体综合测评 |
| 网络诊断 | `ipquality` | IPQuality | `tool-pack` | IP 欺诈分、纯净度与流媒体体检 |
| 网络诊断 | `dns-propagation` | 全球 DoH DNS 传播 | `tool-pack` | Cloudflare/Google/Quad9/AliDNS/DNSPod 并发对照 |
| 穿透组网 | `rathole` | Rathole | `tool-pack` | Rust 高吞吐低延迟内网穿透 |
| 穿透组网 | `sing-box` | sing-box | `tool-pack` | 统一多协议网络内核（含 `check` 校验） |
| 穿透组网 | `netbird` | NetBird | `compose-app` | WireGuard 零信任虚拟局域网 |
| 穿透组网 | `rustdesk-server` | RustDesk Server | `compose-app` | 自建远程桌面中继 (`hbbs` / `hbbr`) |
| Web 安全 | `safeline-waf` | SafeLine 雷池 WAF | `compose-app` | 语义分析社区版 Web 应用防火墙 |
| Web 安全 | `crowdsec-bouncer` | CrowdSec Bouncer | `tool-pack` | 协同威胁情报 + 本地防火墙封禁联动 |
| Web 安全 | `caddy-coraza` | Caddy + Coraza WAF | `compose-app` | Caddy 反代集成 OWASP Coraza WAF |
| 磁盘防扫 | `rclone-sync` | Rclone | `tool-pack` | 多云盘挂载（S3/R2/WebDAV/GDrive/OneDrive） |
| 磁盘防扫 | `disk-analyzer` | 磁盘大文件分析器 | `tool-pack` | 交互式 `ncdu`/`duf` 风格占用树与安全清理 |
| 磁盘防扫 | `endlessh` | Endlessh | `tool-pack` | 低成本 SSH 蜜罐防爆破与扫描消耗 |

## 提交插件（30 秒提 PR）

1. 复制 [`templates/tool-pack-template`](templates/tool-pack-template)（或 [`templates/service-extension-go`](templates/service-extension-go)）到 `plugins/<your-id>/`。
2. 编辑 `manifest.json`、`icon.svg` 和 `README.md`。
3. 本地校验并提交 PR：

```bash
node scripts/validate.mjs
node scripts/build-index.mjs
```

PR 合并后，GitHub Actions 会自动重建 `index.json`（若配置 `MARKETPLACE_SIGNING_KEY`，同步签发 `index.json.sig`）。
