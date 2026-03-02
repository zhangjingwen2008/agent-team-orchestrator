---
name: agent-team-orchestrator
version: 1.0.0
description: 多Agent团队协作中枢 - 让多个Agent像团队一样高效协作，提供任务分配、进度追踪、工作流编排和自动报告生成
author: 景文的Agent Team
keywords: [agent, team, orchestrator, workflow, collaboration, multi-agent]
---

# Agent Team Orchestrator

## 概述

**Agent Team Orchestrator** 是一个多Agent团队协作框架，让你能够轻松管理和协调多个AI Agent共同完成复杂任务。

### 核心能力

- 🤖 **智能任务分配** - 根据Agent专长自动分配任务
- 🔄 **工作流编排** - 定义复杂的多步骤协作流程
- 📊 **实时进度追踪** - 可视化看板展示团队工作状态
- 💬 **Agent间通信** - 内置消息系统支持协作沟通
- 📝 **自动报告生成** - 一键汇总所有Agent的工作成果

## 适用场景

以下情况应激活此技能：

1. 需要多个Agent协作完成复杂项目
2. 想要自动化管理Agent团队的工作流程
3. 需要跟踪多个Agent的工作进度
4. 希望标准化团队的协作模式
5. 需要生成统一的项目报告

## 快速开始

### 安装

```bash
clawhub install agent-team-orchestrator
```

### 基本使用

```bash
# 使用预设团队执行任务
agent-orchestrator run --preset dev-team --task "开发一个新功能"

# 查看团队状态
agent-orchestrator status --preset dev-team

# 启动实时监控看板
agent-orchestrator dashboard
```

## 预设团队

### 🔬 研究团队 (research-team)

适合市场调研、竞品分析等研究类任务

**成员：** Watson → Picasso  
**流程：** 市场研究 → 设计方案

```bash
agent-orchestrator run --preset research-team --task "分析AI市场趋势"
```

### 💻 开发团队 (dev-team)

适合软件开发、产品实现等技术类任务

**成员：** Picasso → Turing → Hemingway  
**流程：** 架构设计 → 开发实现 → 文档编写

```bash
agent-orchestrator run --preset dev-team --task "开发用户认证模块"
```

### 🚀 发布团队 (release-team)

适合产品测试、文档完善到发布的完整流程

**成员：** Turing → Hemingway → Elon  
**流程：** 最终测试 → 文档完善 → 发布上线

```bash
agent-orchestrator run --preset release-team --task "发布v1.0版本"
```

### 📝 内容团队 (content-team)

适合内容创作、从选题到分发的全流程

**成员：** Watson → Hemingway → Elon  
**流程：** 选题研究 → 内容创作 → 多平台分发

```bash
agent-orchestrator run --preset content-team --task "创作一篇技术博客"
```

### ⭐ 完整项目团队 (full-project-team)

适合大型项目，使用全部5个Agent的完整流程

**成员：** Watson → Picasso → Turing → Hemingway → Elon  
**流程：** 研究 → 设计 → 开发 → 文档 → 发布

```bash
agent-orchestrator run --preset full-project-team --task "从零开发一个新产品"
```

## 自定义团队配置

你可以创建自定义的团队配置：

```json
{
  "name": "my-custom-team",
  "description": "我的自定义团队",
  "agents": ["watson", "turing"],
  "workflow": [
    {
      "step": 1,
      "agent": "watson",
      "task": "data-collection",
      "output": "raw-data"
    },
    {
      "step": 2,
      "agent": "turing",
      "task": "data-processing",
      "input": "raw-data",
      "output": "processed-results"
    }
  ]
}
```

保存为 `my-team.json`，然后使用：

```bash
agent-orchestrator run --config my-team.json --task "处理销售数据"
```

## 命令参考

### `run` - 运行Agent团队

```bash
agent-orchestrator run [options]

Options:
  -p, --preset <name>   使用预设团队 (默认: research-team)
  -c, --config <path>   使用自定义配置文件
  -t, --task <desc>     任务描述
```

### `status` - 查看状态

```bash
agent-orchestrator status [options]

Options:
  -p, --preset <name>   团队名称
```

### `dashboard` - 启动看板

```bash
agent-orchestrator dashboard
```

实时显示所有Agent的工作状态和进度。

### `list-presets` - 列出预设

```bash
agent-orchestrator list-presets
```

显示所有可用的团队预设。

### `export` - 导出报告

```bash
agent-orchestrator export [options]

Options:
  -f, --format <format>  导出格式: markdown|html|json (默认: markdown)
  -o, --output <path>    输出路径
```

## 架构说明

### 系统组件

```
┌─────────────────────────────────────────────────────────────┐
│                    User Interface                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 Task Orchestrator                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │ Task Router │→ │ Workflow    │→ │ Agent Dispatcher    │ │
│  │             │  │ Engine      │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼──────┐ ┌────▼─────┐ ┌──────▼──────┐
│   Agent A    │ │ Agent B  │ │   Agent C   │
└───────┬──────┘ └────┬─────┘ └──────┬──────┘
        │             │              │
        └─────────────┼──────────────┘
                      │
┌─────────────────────▼──────────────────────────────────────┐
│              Result Aggregator                             │
└─────────────────────────────────────────────────────────────┘
```

### 核心模块

- **TaskRouter** - 智能任务分配，根据Agent专长匹配任务
- **CommHub** - Agent间通信中心，支持消息传递和状态同步
- **WorkflowEngine** - 工作流引擎，编排复杂的多步骤流程
- **ProgressTracker** - 进度追踪器，实时监控所有Agent状态
- **ReportAggregator** - 报告聚合器，汇总生成最终报告

## 最佳实践

### 1. 选择合适的团队预设

- 研究类任务 → `research-team`
- 开发类任务 → `dev-team`
- 发布类任务 → `release-team`
- 大型项目 → `full-project-team`

### 2. 清晰的任务描述

提供清晰、具体的任务描述，帮助Agent理解目标：

```bash
# ✅ 好的示例
agent-orchestrator run --preset dev-team --task "开发一个用户登录功能，支持邮箱和密码验证，使用JWT token"

# ❌ 不好的示例
agent-orchestrator run --preset dev-team --task "做个登录"
```

### 3. 监控进度

在长时间运行的任务中，使用 dashboard 查看实时进度：

```bash
# 终端1：启动任务
agent-orchestrator run --preset full-project-team --task "开发新产品"

# 终端2：监控进度
agent-orchestrator dashboard
```

### 4. 导出报告

任务完成后导出详细报告用于复盘：

```bash
agent-orchestrator export --format markdown --output project-report.md
```

## 故障排除

### Agent未响应

检查Agent是否正确注册：
```bash
agent-orchestrator status --preset <team-name>
```

### 工作流执行失败

查看详细日志：
```bash
DEBUG=true agent-orchestrator run --preset <name> --task "<task>"
```

### 配置错误

验证配置文件格式：
```bash
# 确保JSON格式正确
node -e "JSON.parse(require('fs').readFileSync('config.json'))"
```

## 贡献指南

欢迎提交Issue和PR！请确保：

1. 代码通过TypeScript编译检查
2. 添加必要的测试用例
3. 更新相关文档

## 许可证

MIT License

---

**Built with ❤️ by 景文的Agent Team**
