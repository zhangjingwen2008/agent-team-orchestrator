"use strict";
/**
 * ReportAggregator - 报告聚合器
 * 汇总所有Agent的输出，生成最终报告
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportAggregator = void 0;
const logger_1 = require("../utils/logger");
class ReportAggregator {
    constructor() {
        this.logger = new logger_1.Logger();
        this.outputs = [];
    }
    /**
     * 收集Agent输出
     */
    collectOutput(agentId, task, result) {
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
    generateReport(results) {
        const lines = [];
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
    export(format) {
        switch (format.toLowerCase()) {
            case 'json':
                return JSON.stringify(this.outputs, null, 2);
            case 'markdown':
            default:
                return this.generateReport(this.outputs);
        }
    }
}
exports.ReportAggregator = ReportAggregator;
