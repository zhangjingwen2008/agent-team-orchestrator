/**
 * Logger - 日志工具
 * 提供格式化的日志输出
 */

import chalk from 'chalk';

export class Logger {
  private silent: boolean;

  constructor(silent: boolean = false) {
    this.silent = silent;
  }

  /**
   * 信息日志
   */
  info(message: string, ...args: any[]): void {
    if (this.silent) return;
    console.log(chalk.blue('ℹ'), message, ...args);
  }

  /**
   * 成功日志
   */
  success(message: string, ...args: any[]): void {
    if (this.silent) return;
    console.log(chalk.green('✔'), message, ...args);
  }

  /**
   * 警告日志
   */
  warn(message: string, ...args: any[]): void {
    if (this.silent) return;
    console.log(chalk.yellow('⚠'), message, ...args);
  }

  /**
   * 错误日志
   */
  error(message: string, ...args: any[]): void {
    if (this.silent) return;
    console.error(chalk.red('✖'), message, ...args);
  }

  /**
   * 调试日志
   */
  debug(message: string, ...args: any[]): void {
    if (this.silent || process.env.DEBUG !== 'true') return;
    console.log(chalk.gray('🐛'), message, ...args);
  }

  /**
   * 标题
   */
  title(message: string): void {
    if (this.silent) return;
    console.log('\n' + chalk.bold.cyan('═'.repeat(50)));
    console.log(chalk.bold.cyan('  ' + message));
    console.log(chalk.bold.cyan('═'.repeat(50)) + '\n');
  }

  /**
   * 分隔线
   */
  divider(): void {
    if (this.silent) return;
    console.log(chalk.gray('─'.repeat(50)));
  }

  /**
   * 设置静默模式
   */
  setSilent(silent: boolean): void {
    this.silent = silent;
  }
}
