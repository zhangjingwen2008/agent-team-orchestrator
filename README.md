# 🤖 Agent Team Orchestrator

> 多Agent团队协作中枢 - 让多个Agent像团队一样高效协作

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/agent-team-orchestrator)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## ✨ 核心特性

- 🎯 **智能任务分配** - 根据Agent专长自动匹配最佳执行者
- 🔄 **工作流编排** - 可视化定义复杂的多步骤协作流程
- 📊 **实时进度追踪** - 动态看板展示团队工作状态
- 💬 **Agent间通信** - 内置消息系统支持无缝协作
- 📝 **自动报告生成** - 一键汇总所有Agent的工作成果
- 🎨 **开箱即用** - 提供5种预设团队模板

## 🚀 快速开始

### 安装

```bash
# 通过ClawHub安装
clawhub install agent-team-orchestrator

# 或通过npm安装
npm install -g agent-team-orchestrator
```

### 一分钟上手

```bash
# 使用研究团队分析市场
agent-orchestrator run --preset research-team --task "分析AI行业趋势"

# 使用开发团队实现功能
agent-orchestrator run --preset dev-team --task "开发用户认证模块"

# 查看实时监控看板
agent-orchestrator dashboard
```

## 📋 预设团队

| 预设 | 成员 | 适用场景 | 命令 |
|------|------|----------|------|
| 🔬 research-team | Watson → Picasso | 市场研究、竞品分析 | `run --preset research-team` |
| 💻 dev-team | Picasso → Turing → Hemingway | 软件开发、功能实现 | `run --preset dev-team` |
| 🚀 release-team | Turing → Hemingway → Elon | 测试发布、上线部署 | `run --preset release-team` |
| 📝 content-team | Watson → Hemingway → Elon | 内容创作、分发推广 | `run --preset content-team` |
| ⭐ full-project-team | 全部5人 | 大型完整项目 | `run --preset full-project-team` |

## 🎬 使用示例

### 示例1：市场调研到设计方案

```bash
$ agent-orchestrator run --preset research-team --task "分析股票分析工具市场"

🚀 启动Agent团队: research-team
👥 团队: 研究团队 - 市场研究到设计方案的完整流程
🤖 Agents: watson, picasso

🚀 开始执行工作流...

📌 Step 1: watson → market-research
   📝 进行全面的市场研究和数据分析
   🔄 watson 正在处理...
✅ watson 完成: market-research

📌 Step 2: picasso → design-based-on-research
   📝 基于研究报告设计产品方案
   🔄 picasso 正在处理...
✅ picasso 完成: design-based-on-research

✅ 任务完成！
```

### 示例2：完整产品开发流程

```bash
$ agent-orchestrator run --preset full-project-team \
  --task "开发一个智能股票分析助手"

🚀 启动Agent团队: full-project-team
👥 团队: 完整项目团队 - 从研究到发布的全流程（5人全阵容）
🤖 Agents: watson, picasso, turing, hemingway, elon

📌 Step 1: watson → market-research
✅ watson 完成: research-report

📌 Step 2: picasso → product-design
✅ picasso 完成: design-spec

📌 Step 3: turing → development
✅ turing 完成: codebase

📌 Step 4: hemingway → documentation
✅ hemingway 完成: docs

📌 Step 5: elon → launch
✅ elon 完成: launched-product

🎉 工作流完成: full-project-team
```

### 示例3：实时监控看板

```bash
$ agent-orchestrator dashboard

┌────────────────────────────────────────────────────────────┐
│  🤖 Agent Team Dashboard                                  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  Overall Progress: ██████████████████░░░░  80%            │
│                                                            │
│  🔬 Watson                                                 │
│     Status: ✅ Done                                        │
│     Progress: ████████████████████ 100%                   │
│                                                            │
│  🎨 Picasso                                                │
│     Status: 🔄 Working                                     │
│     Progress: ██████████████░░░░░░░░ 60%                  │
│     Task: 设计系统架构...                                  │
│                                                            │
│  💻 Turing                                                 │
│     Status: ⏳ Waiting                                     │
│     Progress: ░░░░░░░░░░░░░░░░░░░░░░ 0%                   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

## 🏗️ 架构设计

```
┌─────────────────────────────────────────────────────────────┐
│                    CLI / API Interface                     │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                 AgentOrchestrator                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │ TaskRouter  │→ │ Workflow    │→ │ CommHub             │ │
│  │ 任务路由    │  │ Engine      │  │ 通信中心            │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├──────────────────────┬──────────────────────────────────────┤
│  ┌───────────────────┴──────────────────────────────────┐  │
│  │           ProgressTracker + ReportAggregator         │  │
│  │              进度追踪器 + 报告聚合器                  │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼──────┐ ┌────▼─────┐ ┌──────▼──────┐
│   Watson     │ │ Picasso  │ │   Turing    │
│   🔬         │ │ 🎨       │ │   💻        │
└──────────────┘ └──────────┘ └─────────────┘
```

## 🛠️ 自定义团队

创建 `my-team.json`：

```json
{
  "name": "data-processing-team",
  "description": "数据处理团队",
  "agents": ["watson", "turing"],
  "workflow": [
    {
      "step": 1,
      "agent": "watson",
      "task": "collect-data",
      "output": "raw-data",
      "timeout": 300
    },
    {
      "step": 2,
      "agent": "turing",
      "task": "process-data",
      "input": "raw-data",
      "output": "insights",
      "timeout": 600
    }
  ]
}
```

运行：

```bash
agent-orchestrator run --config my-team.json --task "分析销售数据"
```

## 📚 文档

- [SKILL.md](SKILL.md) - 详细技能文档
- [API文档](docs/API.md) - 程序化接口
- [贡献指南](CONTRIBUTING.md) - 如何参与贡献

## 🎯 使用场景

- **产品开发** - 从需求分析到上线的全流程管理
- **内容创作** - 选题、创作、分发的自动化流水线
- **数据分析** - 数据采集、处理、可视化的协作
- **市场推广** - 调研、策划、执行的完整流程
- **任何需要多Agent协作的复杂任务**

## 🔧 高级配置

### 环境变量

```bash
# 启用调试模式
DEBUG=true agent-orchestrator run --preset dev-team

# 设置日志级别
LOG_LEVEL=debug agent-orchestrator dashboard
```

### 配置文件

全局配置 `~/.agent-orchestrator/config.json`：

```json
{
  "defaultPreset": "dev-team",
  "timeout": 300,
  "retry": 2,
  "dashboard": {
    "refreshInterval": 1000,
    "theme": "dark"
  }
}
```

## 🤝 贡献

欢迎提交Issue和PR！

```bash
# 克隆仓库
git clone https://github.com/yourusername/agent-team-orchestrator.git

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test
```

## 📄 许可证

MIT License © 2024 景文的Agent Team

---

<p align="center">
  Built with ❤️ by <strong>Watson</strong> 🔬 <strong>Picasso</strong> 🎨 <strong>Turing</strong> 💻 <strong>Hemingway</strong> 📝 <strong>Elon</strong> 🚀
</p>
