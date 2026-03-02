/**
 * AgentOrchestrator - 主控制器
 * 协调所有模块完成Agent团队协作
 */

import { TaskRouter } from './task-router';
import { CommHub } from './comm-hub';
import { WorkflowEngine } from './workflow-engine';
import { ProgressTracker } from './progress-tracker';
import { ReportAggregator } from './report-aggregator';
import { Logger } from '../utils/logger';
import * as fs from 'fs';
import * as path from 'path';

interface RunOptions {
  preset?: string;
  config?: string;
  task: string;
}

interface TeamConfig {
  name: string;
  agents: string[];
  workflow: WorkflowStep[];
}

interface WorkflowStep {
  step: number;
  agent: string;
  task: string;
  input?: string | string[];
  output: string;
}

export class AgentOrchestrator {
  private taskRouter: TaskRouter;
  private commHub: CommHub;
  private workflowEngine: WorkflowEngine;
  private progressTracker: ProgressTracker;
  private reportAggregator: ReportAggregator;
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
    this.taskRouter = new TaskRouter();
    this.commHub = new CommHub();
    this.workflowEngine = new WorkflowEngine();
    this.progressTracker = new ProgressTracker();
    this.reportAggregator = new ReportAggregator();
  }

  /**
   * 运行Agent团队
   */
  async run(options: RunOptions): Promise<any> {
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
  private async loadTeamConfig(options: RunOptions): Promise<TeamConfig> {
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
  private async executeWorkflow(config: TeamConfig, task: string): Promise<any[]> {
    const results: any[] = [];
    const context: Record<string, any> = { originalTask: task };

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
        
      } catch (error) {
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
  private prepareInput(step: WorkflowStep, context: Record<string, any>): any {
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
  private async executeAgentTask(agentId: string, task: string, input: any): Promise<any> {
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
  listPresets(): void {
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
  async exportReport(format: string, outputPath?: string): Promise<void> {
    const report = this.reportAggregator.export(format);
    
    if (outputPath) {
      fs.writeFileSync(outputPath, report);
      this.logger.success(`📄 报告已保存: ${outputPath}`);
    } else {
      console.log(report);
    }
  }

  /**
   * 延迟函数
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
