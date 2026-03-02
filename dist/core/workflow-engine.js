"use strict";
/**
 * WorkflowEngine - 工作流引擎
 * 编排复杂的多步骤工作流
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
exports.WorkflowEngine = void 0;
const logger_1 = require("../utils/logger");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class WorkflowEngine {
    constructor() {
        this.logger = new logger_1.Logger();
        this.workflows = new Map();
        this.activeWorkflows = new Map();
        this.loadPresets();
    }
    /**
     * 加载预设工作流
     */
    loadPresets() {
        const presetsDir = path.join(__dirname, '../../presets');
        if (!fs.existsSync(presetsDir)) {
            return;
        }
        const files = fs.readdirSync(presetsDir).filter(f => f.endsWith('.json'));
        for (const file of files) {
            try {
                const content = fs.readFileSync(path.join(presetsDir, file), 'utf-8');
                const workflow = JSON.parse(content);
                this.workflows.set(workflow.name, workflow);
            }
            catch (error) {
                this.logger.warn(`加载预设失败: ${file}`);
            }
        }
    }
    /**
     * 加载预设工作流
     */
    loadPreset(name) {
        return this.workflows.get(name) || null;
    }
    /**
     * 定义自定义工作流
     */
    defineWorkflow(workflow) {
        this.workflows.set(workflow.name, workflow);
        this.logger.info(`✅ 工作流已定义: ${workflow.name}`);
    }
    /**
     * 执行工作流
     */
    async execute(workflowName, initialContext = {}) {
        const workflow = this.workflows.get(workflowName);
        if (!workflow) {
            throw new Error(`工作流不存在: ${workflowName}`);
        }
        const workflowId = this.generateWorkflowId();
        const context = {
            variables: { ...initialContext },
            currentStep: 0,
            results: {}
        };
        this.activeWorkflows.set(workflowId, context);
        this.logger.info(`🚀 启动工作流: ${workflow.name} (${workflowId})`);
        try {
            const sortedSteps = [...workflow.steps].sort((a, b) => a.step - b.step);
            for (const step of sortedSteps) {
                context.currentStep = step.step;
                this.logger.info(`\n📌 Step ${step.step}: ${step.agent} → ${step.task}`);
                if (step.description) {
                    this.logger.info(`   📝 ${step.description}`);
                }
                // 准备输入
                const input = this.prepareInput(step, context);
                // 执行步骤
                const result = await this.executeStep(step, input);
                // 保存结果
                context.results[step.output] = result;
                context.variables[step.output] = result;
                this.logger.success(`   ✅ 完成: ${step.output}`);
            }
            this.logger.success(`\n🎉 工作流完成: ${workflow.name}`);
            return context.results;
        }
        catch (error) {
            this.logger.error(`\n❌ 工作流失败: ${workflow.name}`, error);
            throw error;
        }
        finally {
            this.activeWorkflows.delete(workflowId);
        }
    }
    /**
     * 准备输入数据
     */
    prepareInput(step, context) {
        if (!step.input) {
            return context.variables;
        }
        if (Array.isArray(step.input)) {
            const inputs = {};
            for (const key of step.input) {
                if (context.results[key] !== undefined) {
                    inputs[key] = context.results[key];
                }
            }
            return inputs;
        }
        return context.results[step.input] || context.variables;
    }
    /**
     * 执行单个步骤
     */
    async executeStep(step, input) {
        // 模拟Agent执行任务
        // 实际实现中会调用具体的Agent
        const timeout = step.timeout || 300;
        const maxRetries = step.retry || 1;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                return await this.runAgentTask(step.agent, step.task, input, timeout);
            }
            catch (error) {
                if (attempt === maxRetries) {
                    throw error;
                }
                this.logger.warn(`   ⚠️ 重试 ${attempt}/${maxRetries}...`);
                await this.delay(1000);
            }
        }
        throw new Error(`步骤执行失败: ${step.task}`);
    }
    /**
     * 运行Agent任务
     */
    async runAgentTask(agent, task, input, timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                reject(new Error(`任务超时: ${task}`));
            }, timeout * 1000);
            // 模拟异步任务
            setTimeout(() => {
                clearTimeout(timer);
                resolve({
                    agent,
                    task,
                    input,
                    output: `[${agent}] 完成了: ${task}`,
                    timestamp: new Date().toISOString()
                });
            }, 500);
        });
    }
    /**
     * 获取工作流列表
     */
    listWorkflows() {
        return Array.from(this.workflows.values()).map(w => ({
            name: w.name,
            description: w.description,
            steps: w.steps.length
        }));
    }
    /**
     * 获取工作流详情
     */
    getWorkflow(name) {
        return this.workflows.get(name) || null;
    }
    /**
     * 验证工作流
     */
    validateWorkflow(workflow) {
        const errors = [];
        if (!workflow.name) {
            errors.push('工作流名称不能为空');
        }
        if (!workflow.steps || workflow.steps.length === 0) {
            errors.push('工作流必须包含至少一个步骤');
        }
        // 检查步骤序号
        const stepNumbers = workflow.steps.map(s => s.step).sort((a, b) => a - b);
        for (let i = 0; i < stepNumbers.length; i++) {
            if (stepNumbers[i] !== i + 1) {
                errors.push(`步骤序号不连续: 缺少步骤 ${i + 1}`);
                break;
            }
        }
        // 检查Agent是否存在
        for (const step of workflow.steps) {
            if (!step.agent) {
                errors.push(`步骤 ${step.step} 未指定Agent`);
            }
            if (!step.task) {
                errors.push(`步骤 ${step.step} 未指定任务`);
            }
        }
        return errors;
    }
    /**
     * 生成工作流ID
     */
    generateWorkflowId() {
        return `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    /**
     * 延迟函数
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
exports.WorkflowEngine = WorkflowEngine;
