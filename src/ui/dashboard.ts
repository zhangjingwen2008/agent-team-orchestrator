/**
 * DashboardUI - 看板界面
 * 提供实时监控和可视化展示
 */

import { Logger } from '../utils/logger';
import chalk from 'chalk';

export class DashboardUI {
  private logger: Logger;

  constructor() {
    this.logger = new Logger();
  }

  /**
   * 显示状态
   */
  async showStatus(preset: string): Promise<void> {
    console.log(chalk.bold(`\n📊 ${preset} Team Status\n`));
    console.log('Team: ' + chalk.cyan(preset));
    console.log('Status: ' + chalk.green('Active'));
    console.log('Agents: Watson 🔬, Picasso 🎨, Turing 💻, Hemingway 📝, Elon 🚀\n');
  }

  /**
   * 启动实时看板
   */
  async startRealtimeDashboard(): Promise<void> {
    console.log(chalk.bold('\n🤖 Agent Team Real-time Dashboard\n'));
    console.log('Press Ctrl+C to exit\n');
    
    // 模拟实时更新
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (progress > 100) progress = 0;
      
      console.clear();
      console.log(chalk.bold('┌──────────────────────────────────────────────┐'));
      console.log(chalk.bold('│  🤖 Agent Team Dashboard                    │'));
      console.log(chalk.bold('├──────────────────────────────────────────────┤'));
      console.log(`│  Progress: ${this.renderBar(progress)} ${progress}%       │`);
      console.log(chalk.bold('└──────────────────────────────────────────────┘'));
    }, 1000);

    // 按任意键退出
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', () => {
      clearInterval(interval);
      process.exit(0);
    });
  }

  /**
   * 渲染进度条
   */
  private renderBar(progress: number, width: number = 20): string {
    const filled = Math.round((progress / 100) * width);
    return '█'.repeat(filled) + '░'.repeat(width - filled);
  }
}
