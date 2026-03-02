/**
 * ReportAggregator - 报告聚合器
 * 汇总所有Agent的输出，生成最终报告
 */

import { Logger } from '../utils/logger';

interface AgentOutput {
  agent: string;
  task: string;
  output: string;
  result: any;
  timestamp: string;
}

export class ReportAggregator {
  private logger: Logger;
  private outputs: AgentOutput[];

  constructor() {
    this.logger = new Logger();
    this.outputs = [];
  }

  /**
   * 收集Agent输出
   */
  collectOutput(agentId: string, task: string, result: any): void {
    this.outputs.push({
      agent: agentId,
      task,
      output: result.output || JSON.stringify(result),
      result,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * 生成报告
   */
  generateReport(results: any[]): string {
    const lines: string[] = [];
    
    lines.push('# Agent Team Execution Report');
    lines.push(`\nGenerated: ${new Date().toLocaleString()}\n`);
    lines.push('---\n');
    
    for (const result of results) {
      lines.push(`\n## ${result.agent} - ${result.task}`);
      lines.push(`\n**Status:** ✅ Completed`);
      lines.push(`\n**Output:** ${result.output || 'N/A'}`);
      lines.push(`\n**Timestamp:** ${result.timestamp || new Date().toISOString()}`);
      lines.push('\n---');
    }
    
    return lines.join('\n');
  }

  /**
   * 导出报告
   */
  export(format: string): string {
    switch (format.toLowerCase()) {
      case 'json':
        return JSON.stringify(this.outputs, null, 2);
      case 'markdown':
      default:
        return this.generateReport(this.outputs);
    }
  }
}
