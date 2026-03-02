"use strict";
/**
 * ProgressTracker - 进度追踪器
 * 实时跟踪所有Agent的工作进度
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressTracker = void 0;
const logger_1 = require("../utils/logger");
const chalk_1 = __importDefault(require("chalk"));
class ProgressTracker {
    constructor() {
        this.logger = new logger_1.Logger();
        this.agents = new Map();
        this.totalTasks = 0;
        this.completedTasks = 0;
    }
    /**
     * 注册Agent
     */
    registerAgent(agentId, name, emoji) {
        const agentInfo = this.getDefaultAgentInfo(agentId);
        this.agents.set(agentId, {
            id: agentId,
            name: name || agentInfo.name,
            emoji: emoji || agentInfo.emoji,
            status: 'idle',
            progress: 0
        });
    }
    /**
     * 更新Agent状态
     */
    updateStatus(agentId, status, task) {
        const agent = this.agents.get(agentId);
        if (!agent) {
            this.logger.warn(`未知Agent: ${agentId}`);
            return;
        }
        agent.status = status;
        if (status === 'working') {
            agent.startTime = new Date();
            agent.currentTask = task;
            agent.progress = 0;
        }
        else if (status === 'completed' || status === 'failed') {
            agent.endTime = new Date();
            agent.progress = status === 'completed' ? 100 : agent.progress;
            if (status === 'completed') {
                this.completedTasks++;
            }
        }
        this.agents.set(agentId, agent);
    }
    /**
     * 更新进度百分比
     */
    updateProgress(agentId, progress) {
        const agent = this.agents.get(agentId);
        if (agent) {
            agent.progress = Math.min(100, Math.max(0, progress));
            this.agents.set(agentId, agent);
        }
    }
    /**
     * 设置总任务数
     */
    setTotalTasks(count) {
        this.totalTasks = count;
    }
    /**
     * 获取整体进度
     */
    getOverallProgress() {
        const agents = Array.from(this.agents.values());
        if (agents.length === 0) {
            return {
                overallProgress: 0,
                agents: [],
                completedTasks: 0,
                totalTasks: 0
            };
        }
        const totalProgress = agents.reduce((sum, agent) => sum + agent.progress, 0);
        const overallProgress = Math.round(totalProgress / agents.length);
        return {
            overallProgress,
            agents,
            completedTasks: this.completedTasks,
            totalTasks: this.totalTasks
        };
    }
    /**
     * 生成可视化看板
     */
    generateDashboard() {
        const progress = this.getOverallProgress();
        let output = '\n';
        output += chalk_1.default.bold('┌────────────────────────────────────────────────────────────┐\n');
        output += chalk_1.default.bold('│  🤖 Agent Team Dashboard                                  │\n');
        output += chalk_1.default.bold('├────────────────────────────────────────────────────────────┤\n');
        output += `│                                                            │\n`;
        // 整体进度条
        const barWidth = 40;
        const filledWidth = Math.round((progress.overallProgress / 100) * barWidth);
        const bar = '█'.repeat(filledWidth) + '░'.repeat(barWidth - filledWidth);
        output += `│  Overall Progress: ${chalk_1.default.cyan(bar)} ${progress.overallProgress}%\n`;
        output += `│                                                            │\n`;
        // Agent卡片
        const agentCards = progress.agents.map(agent => {
            const statusColor = this.getStatusColor(agent.status);
            const statusText = this.getStatusText(agent.status);
            return [
                `│  ${agent.emoji} ${chalk_1.default.bold(agent.name.padEnd(10))}`,
                `│     Status: ${statusColor(statusText.padEnd(10))}`,
                `│     Progress: ${this.renderMiniBar(agent.progress)} ${agent.progress}%`,
                agent.currentTask ? `│     Task: ${chalk_1.default.gray(agent.currentTask.substring(0, 35))}` : ''
            ].filter(Boolean).join('\n');
        }).join('\n│\n');
        output += agentCards + '\n';
        output += `│                                                            │\n`;
        // 统计信息
        output += `│  📊 Statistics:                                            │\n`;
        output += `│     Completed: ${chalk_1.default.green(progress.completedTasks.toString())}/${progress.totalTasks} tasks\n`;
        output += `│     Active Agents: ${progress.agents.filter(a => a.status === 'working').length}\n`;
        output += `│                                                            │\n`;
        output += chalk_1.default.bold('└────────────────────────────────────────────────────────────┘\n');
        return output;
    }
    /**
     * 获取Agent状态报告
     */
    getStatusReport() {
        const progress = this.getOverallProgress();
        const lines = [];
        lines.push('\n📋 Agent Status Report');
        lines.push('═'.repeat(50));
        for (const agent of progress.agents) {
            const duration = agent.startTime && agent.endTime
                ? Math.round((agent.endTime.getTime() - agent.startTime.getTime()) / 1000)
                : agent.startTime
                    ? Math.round((Date.now() - agent.startTime.getTime()) / 1000)
                    : 0;
            lines.push(`\n${agent.emoji} ${agent.name}`);
            lines.push(`   Status: ${this.getStatusText(agent.status)}`);
            lines.push(`   Progress: ${agent.progress}%`);
            if (agent.currentTask) {
                lines.push(`   Current Task: ${agent.currentTask}`);
            }
            if (duration > 0) {
                lines.push(`   Duration: ${duration}s`);
            }
        }
        lines.push('\n' + '═'.repeat(50));
        lines.push(`Overall: ${progress.overallProgress}% complete`);
        return lines.join('\n');
    }
    /**
     * 渲染迷你进度条
     */
    renderMiniBar(progress, width = 20) {
        const filled = Math.round((progress / 100) * width);
        return chalk_1.default.green('█'.repeat(filled)) + chalk_1.default.gray('░'.repeat(width - filled));
    }
    /**
     * 获取状态颜色
     */
    getStatusColor(status) {
        switch (status) {
            case 'idle': return chalk_1.default.gray;
            case 'working': return chalk_1.default.yellow;
            case 'completed': return chalk_1.default.green;
            case 'failed': return chalk_1.default.red;
            default: return chalk_1.default.white;
        }
    }
    /**
     * 获取状态文本
     */
    getStatusText(status) {
        switch (status) {
            case 'idle': return '⏳ Idle';
            case 'working': return '🔄 Working';
            case 'completed': return '✅ Done';
            case 'failed': return '❌ Failed';
            default: return 'Unknown';
        }
    }
    /**
     * 获取默认Agent信息
     */
    getDefaultAgentInfo(agentId) {
        const defaults = {
            watson: { name: 'Watson', emoji: '🔬' },
            picasso: { name: 'Picasso', emoji: '🎨' },
            turing: { name: 'Turing', emoji: '💻' },
            hemingway: { name: 'Hemingway', emoji: '📝' },
            elon: { name: 'Elon', emoji: '🚀' }
        };
        return defaults[agentId] || { name: agentId, emoji: '🤖' };
    }
}
exports.ProgressTracker = ProgressTracker;
