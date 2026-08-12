# llm-wiki

一个面向项目全生命周期的轻量知识库：把项目开发、架构决策、部署运维和问题复盘沉淀成可以继续学习、复用和执行的知识，并把稳定流程包装成 skill 和 MCP 配置。

## 为什么这样组织

这个仓库采用 Karpathy 风格的轻量方案：纯 Markdown、清晰目录、少量模板和脚本。Markdown 是唯一事实源。知识按性质分层：思想原则、项目经验、可执行 playbook、skill、MCP 和待提炼的学习材料各自独立；索引只负责定位，不把不同成熟度的内容混成一类。

## 快速开始

1. 阅读 [知识库工作流](knowledge-workflow.md)。
2. 新项目从 [项目初始化 playbook](playbooks/project-init.md) 开始。
3. 项目事实放在 `projects/<project-name>/`。
4. 领域、架构和一致性总结放在 `principles/`；重复验证的操作步骤放在 `playbooks/`。
5. 在新机器上运行 `scripts/install-skill.ps1 -All`，再在目标项目运行 `scripts/install-mcp.ps1 -Profile core -ProjectPath <项目路径>`。

## 目录

| 目录 | 用途 |
| --- | --- |
| `principles` | 领域设计、架构决策、一致性等可迁移思想 |
| `projects` | 项目专属事实、决策、经验和链接 |
| `playbooks` | 已验证的部署、VPS、初始化、回滚和恢复步骤 |
| `skills` | 可安装到 Codex 的本地 skill |
| `mcp` | 不含密钥的 MCP 配置 profile 和说明 |
| `inbox` | 尚未提炼的学习笔记、临时观察和待整理材料 |
| `templates` | 统一记录格式 |
| `scripts` | 安装、检查和新项目初始化脚本 |

## 安全边界

公开仓库只提交通用流程、占位符和非敏感经验。令牌通过环境变量或密钥管理器注入；私有主机名、生产日志、备份和账号信息留在项目私有环境。

## 状态

第一版先解决检索和复用，不引入数据库、向量库或复杂站点生成。等文档数量和检索痛点真实出现后，再增加静态站点或搜索索引。

## License

[MIT](LICENSE)
