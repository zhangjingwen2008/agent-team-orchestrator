/**
 * WorkflowEngine - 工作流引擎
 * 编排复杂的多步骤工作流
 */

import { Logger } from '../utils/logger';
import * as fs from 'fs';
import * as path from 'path';

export interface WorkflowStep {
  step: number;
  agent: string;
  task: string;
  description?: string;
  input?: string | string[];
  output: string;
  timeout?: number; // 超时时间（秒）
  retry?: number;   // 重试次数
}

export interface Workflow {
  name: string;
  description: string;
  agents: string[];
  steps: WorkflowStep[];
}

interface WorkflowContext {
  variables: Record<string, any>;
  currentStep: number;
  results: Record<string, any>;
}

export class WorkflowEngine {
  private logger: Logger;
  private workflows: Map<string, Workflow>;
  private activeWorkflows: Map<string, WorkflowContext>;

  constructor() {
    this.logger = new Logger();
    this.workflows = new Map();
    this.activeWorkflows = new Map();
    this.loadPresets();
  }

  /**
   * 加载预设工作流
   */
  private loadPresets(): void {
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
      } catch (error) {
        this.logger.warn(`加载预设失败: ${file}`);
      }
    }
  }

  /**
   * 加载预设工作流
   */
  loadPreset(name: string): Workflow | null {
    return this.workflows.get(name) || null;
  }

  /**
   * 定义自定义工作流
   */
  defineWorkflow(workflow: Workflow): void {
    this.workflows.set(workflow.name, workflow);
    this.logger.info(`✅ 工作流已定义: ${workflow.name}`);
  }

  /**
   * 执行工作流
   */
  async execute(workflowName: string, initialContext: Record<string, any> = {}): Promise<Record<string, any>> {
    const workflow = this.workflows.get(workflowName);
    if (!workflow) {
      throw new Error(`工作流不存在: ${workflowName}`);
    }

    const workflowId = this.generateWorkflowId();
    const context: WorkflowContext = {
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

    } catch (error) {
      this.logger.error(`\n❌ 工作流失败: ${workflow.name}`, error);
      throw error;
    } finally {
      this.activeWorkflows.delete(workflowId);
    }
  }

  /**
   * 准备输入数据
   */
  private prepareInput(step: WorkflowStep, context: WorkflowContext): any {
    if (!step.input) {
      return context.variables;
    }

    if (Array.isArray(step.input)) {
      const inputs: Record<string, any> = {};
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
  private async executeStep(step: WorkflowStep, input: any): Promise<any> {
    // 模拟Agent执行任务
    // 实际实现中会调用具体的Agent
    
    const timeout = step.timeout || 300;
    const maxRetries = step.retry || 1;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await this.runAgentTask(step.agent, step.task, input, timeout);
      } catch (error) {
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
  private async runAgentTask(agent: string, task: string, input: any, timeout: number): Promise<any> {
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
  listWorkflows(): Array<{ name: string; description: string; steps: number }> {
    return Array.from(this.workflows.values()).map(w => ({
      name: w.name,
      description: w.description,
      steps: w.steps.length
    }));
  }

  /**
   * 获取工作流详情
   */
  getWorkflow(name: string): Workflow | null {
    return this.workflows.get(name) || null;
  }

  /**
   * 验证工作流
   */
  validateWorkflow(workflow: Workflow): string[] {
    const errors: string[] = [];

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
  private generateWorkflowId(): string {
    return `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 延迟函数
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
