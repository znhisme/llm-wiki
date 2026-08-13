# llm-wiki

一个面向项目全生命周期的轻量知识库和按需 Codex 插件：把项目开发、架构决策、部署运维和问题复盘沉淀成可以继续学习、复用和执行的知识。插件只提供“从现有目录安装工具”和“从项目提取经验”两个显式入口；其他内容保持为 Markdown、playbook、模板或脚本。

## 为什么这样组织

这个仓库采用 Karpathy 风格的轻量方案：纯 Markdown、清晰目录、少量模板和脚本。Markdown 是唯一事实源。知识按性质分层，Skill 只承担需要用户明确触发的入口，不把每份部署、架构或项目经验文档都包装成 Skill。

## 快速开始

1. 阅读 [知识库工作流](knowledge-workflow.md)。
2. 新项目从 [项目初始化 playbook](playbooks/project-init.md) 开始。
3. 项目事实放在 `projects/<project-name>/`。
4. 领域、架构和一致性总结放在 `principles/`；重复验证的操作步骤放在 `playbooks/`。
5. 安装插件后，在目标项目中明确调用 `$install-project-tools` 或 `$extract-project-experience`。两者默认从 GitHub `main` 获取最新知识。

## 目录

| 目录 | 用途 |
| --- | --- |
| `principles` | 领域设计、架构决策、一致性等可迁移思想 |
| `projects` | 项目专属事实、决策、经验和链接 |
| `playbooks` | 已验证的部署、VPS、初始化、回滚和恢复步骤 |
| `skills` | 仅包含工具安装和项目经验提取两个显式入口 |
| `tools` | 常用 MCP、skill 合集、插件、框架、CLI 和辅助开发工具的安装/更新记录与方法 |
| `preferences` | 基于项目证据形成的偏好和透明决策矩阵 |
| `plugins/llm-wiki` | 不含 MCP/hook 的按需 Codex 插件包 |
| `inbox` | 尚未提炼的学习笔记、临时观察和待整理材料 |
| `templates` | 统一记录格式 |
| `scripts` | 跨平台同步、skill 管理、校验和项目初始化 CLI |

## 跨平台 CLI

要求 Node.js 18+ 和 Git，Windows、macOS、Linux 使用相同命令；不依赖 PowerShell、Bash、Python 或第三方 npm 包：

```text
node scripts/llm-wiki.mjs sync
node scripts/llm-wiki.mjs skill list
node scripts/llm-wiki.mjs skill install install-project-tools --project <path>
node scripts/llm-wiki.mjs skill install extract-project-experience --project <path>
node scripts/llm-wiki.mjs project init my-project --path <path>
node scripts/llm-wiki.mjs validate
```

`sync` 默认获取 GitHub `main` 的最新提交并写入用户缓存，不修改目标项目。只有明确执行 `skill install/update` 才会写入目标项目的 `.agents/`，并在 `.agents/llm-wiki.json` 记录来源提交。离线模式只能在用户明确指定时使用，并按“已有缓存 > 插件内快照”回退。

## 按需插件

仓库通过 `.agents/plugins/marketplace.json` 提供 `llm-wiki` 插件。插件只暴露两个 Skill，并打包它们需要读取的知识与 CLI；不包含 `.mcp.json`、connector、hook 或启动任务。两个 Skill 都禁止隐式调用。安装插件本身不会读取项目、安装工具、提取经验或创建 Issue/PR。

通过 Codex CLI 安装公开 marketplace 和插件：

```text
codex plugin marketplace add znhisme/llm-wiki
codex plugin add llm-wiki@llm-wiki
```

更新 marketplace 与插件：

```text
codex plugin marketplace upgrade llm-wiki
codex plugin add llm-wiki@llm-wiki
```

安装或更新插件后请开启新任务，使新的 skill 清单生效。插件可以单独启用或禁用；当前版本有意不打包 MCP。是否增加可选 MCP 的判断见 [分发架构决策](principles/distribution-architecture.md)。

主要显式入口：

- `$install-project-tools`：只从 `tools/` 中已有的具体记录安装或更新命名工具；找不到记录就返回不支持。
- `$extract-project-experience`：结合代码、历史和 Matt Pocock Skills 的路由与决策流程整理项目经验；人工审核后再单独选择是否提交 Issue/PR。

## 安全边界

公开仓库只提交通用流程、占位符和非敏感经验。令牌通过环境变量或密钥管理器注入；私有主机名、生产日志、备份和账号信息留在项目私有环境。

## 状态

第一版先解决检索和复用，不引入数据库、向量库或复杂站点生成。等文档数量和检索痛点真实出现后，再增加静态站点或搜索索引。

## License

[MIT](LICENSE)
