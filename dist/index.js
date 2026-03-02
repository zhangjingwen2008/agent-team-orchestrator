#!/usr/bin/env node
"use strict";
/**
 * Agent Team Orchestrator
 * 多Agent团队协作中枢
 */
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const orchestrator_1 = require("./core/orchestrator");
const dashboard_1 = require("./ui/dashboard");
const logger_1 = require("./utils/logger");
const program = new commander_1.Command();
const logger = new logger_1.Logger();
program
    .name('agent-orchestrator')
    .description('多Agent团队协作中枢 - 让多个Agent像团队一样高效协作')
    .version('1.0.0');
// 使用预设运行
program
    .command('run')
    .description('启动Agent团队执行任务')
    .option('-p, --preset <name>', '使用预设团队配置', 'research-team')
    .option('-c, --config <path>', '使用自定义配置文件')
    .option('-t, --task <description>', '任务描述', '')
    .action(async (options) => {
    try {
        const orchestrator = new orchestrator_1.AgentOrchestrator();
        logger.info(`🚀 启动Agent团队: ${options.preset}`);
        logger.info(`📝 任务: ${options.task}`);
        const result = await orchestrator.run({
            preset: options.preset,
            config: options.config,
            task: options.task
        });
        logger.success('✅ 任务完成！');
        console.log('\n📊 执行结果:');
        console.log(result);
    }
    catch (error) {
        logger.error('❌ 执行失败:', error);
        process.exit(1);
    }
});
// 查看状态
program
    .command('status')
    .description('查看Agent团队当前状态')
    .option('-p, --preset <name>', '团队名称', 'research-team')
    .action(async (options) => {
    const dashboard = new dashboard_1.DashboardUI();
    await dashboard.showStatus(options.preset);
});
// 查看看板
program
    .command('dashboard')
    .description('启动实时监控看板')
    .action(async () => {
    const dashboard = new dashboard_1.DashboardUI();
    await dashboard.startRealtimeDashboard();
});
// 列出预设
program
    .command('list-presets')
    .description('列出所有可用的团队预设')
    .action(() => {
    const orchestrator = new orchestrator_1.AgentOrchestrator();
    orchestrator.listPresets();
});
// 导出报告
program
    .command('export')
    .description('导出执行报告')
    .option('-f, --format <format>', '导出格式 (markdown|html|json)', 'markdown')
    .option('-o, --output <path>', '输出路径')
    .action(async (options) => {
    const orchestrator = new orchestrator_1.AgentOrchestrator();
    await orchestrator.exportReport(options.format, options.output);
});
program.parse();
