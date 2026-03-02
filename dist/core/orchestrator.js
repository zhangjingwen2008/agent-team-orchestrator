"use strict";
/**
 * AgentOrchestrator - 主控制器
 * 协调所有模块完成Agent团队协作
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentOrchestrator = void 0;
const task_router_1 = require("./task-router");
const comm_hub_1 = require("./comm-hub");
const workflow_engine_1 = require("./workflow-engine");
const progress_tracker_1 = require("./progress-tracker");
const report_aggregator_1 = require("./report-aggregator");
const logger_1 = require("../utils/logger");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class AgentOrchestrator {
    constructor() {
        this.logger = new logger_1.Logger();
        this.taskRouter = new task_router_1.TaskRouter();
        this.commHub = new comm_hub_1.CommHub();
        this.workflowEngine = new workflow_engine_1.WorkflowEngine();
        this.progressTracker = new progress_tracker_1.ProgressTracker();
        this.reportAggregator = new report_aggregator_1.ReportAggregator();
    }
    /**
     * 运行Agent团队
     */
    async run(options) {
        this.logger.info('🎯 初始化Agent团队...');
        // 加载团队配置
        const teamConfig = await this.loadTeamConfig(options);
        this.logger.info(`👥 团队: ${teamConfig.name}`);
        this.logger.info(`🤖 Agents: ${teamConfig.agents.join(', ')}`);
        // 初始化进度追踪
        for (const agent of teamConfig.agents) {
            this.progressTracker.registerAgent(agent);
        }
        // 执行工作流
        this.logger.info('\n🚀 开始执行工作流...\n');
        const results = await this.executeWorkflow(teamConfig, options.task);
        // 生成报告
        const report = this.reportAggregator.generateReport(results);
        return {
            team: teamConfig.name,
            task: options.task,
            results,
            report
        };
    }
    /**
     * 加载团队配置
     */
    async loadTeamConfig(options) {
        if (options.config) {
            // 加载自定义配置
            const configPath = path.resolve(options.config);
            const configContent = fs.readFileSync(configPath, 'utf-8');
            return JSON.parse(configContent);
        }
        // 加载预设配置
        const presetName = options.preset || 'research-team';
        const presetPath = path.join(__dirname, '../../presets', `${presetName}.json`);
        if (!fs.existsSync(presetPath)) {
            throw new Error(`预设不存在: ${presetName}`);
        }
        const presetContent = fs.readFileSync(presetPath, 'utf-8');
        return JSON.parse(presetContent);
    }
    /**
     * 执行工作流
     */
    async executeWorkflow(config, task) {
        const results = [];
        const context = { originalTask: task };
        // 按步骤排序
        const sortedSteps = [...config.workflow].sort((a, b) => a.step - b.step);
        for (const step of sortedSteps) {
            this.logger.info(`\n📌 Step ${step.step}: ${step.agent} → ${step.task}`);
            // 准备输入
            const input = this.prepareInput(step, context);
            // 更新进度
            this.progressTracker.updateStatus(step.agent, 'working');
            try {
                // 执行任务
                const result = await this.executeAgentTask(step.agent, step.task, input);
                // 保存结果到上下文
                context[step.output] = result;
                results.push({
                    step: step.step,
                    agent: step.agent,
                    task: step.task,
                    output: step.output,
                    result
                });
                // 更新进度为完成
                this.progressTracker.updateStatus(step.agent, 'completed');
                this.logger.success(`✅ ${step.agent} 完成: ${step.task}`);
            }
            catch (error) {
                this.progressTracker.updateStatus(step.agent, 'failed');
                this.logger.error(`❌ ${step.agent} 失败:`, error);
                throw error;
            }
        }
        return results;
    }
    /**
     * 准备输入数据
     */
    prepareInput(step, context) {
        if (!step.input) {
            return context.originalTask;
        }
        if (Array.isArray(step.input)) {
            return step.input.map(key => context[key]).filter(Boolean);
        }
        return context[step.input] || context.originalTask;
    }
    /**
     * 执行Agent任务
     */
    async executeAgentTask(agentId, task, input) {
        // 模拟Agent执行任务
        // 实际实现中，这里会调用具体的Agent
        this.logger.info(`   🔄 ${agentId} 正在处理...`);
        // 模拟处理时间
        await this.delay(1000);
        return {
            agent: agentId,
            task,
            input,
            output: `[${agentId}] 完成了任务: ${task}`,
            timestamp: new Date().toISOString()
        };
    }
    /**
     * 列出所有预设
     */
    listPresets() {
        const presetsDir = path.join(__dirname, '../../presets');
        if (!fs.existsSync(presetsDir)) {
            this.logger.warn('预设目录不存在');
            return;
        }
        const presets = fs.readdirSync(presetsDir)
            .filter(f => f.endsWith('.json'))
            .map(f => f.replace('.json', ''));
        this.logger.info('📋 可用预设:');
        presets.forEach(preset => {
            console.log(`  • ${preset}`);
        });
    }
    /**
     * 导出报告
     */
    async exportReport(format, outputPath) {
        const report = this.reportAggregator.export(format);
        if (outputPath) {
            fs.writeFileSync(outputPath, report);
            this.logger.success(`📄 报告已保存: ${outputPath}`);
        }
        else {
            console.log(report);
        }
    }
    /**
     * 延迟函数
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
exports.AgentOrchestrator = AgentOrchestrator;
