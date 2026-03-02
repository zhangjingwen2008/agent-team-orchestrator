"use strict";
/**
 * Logger - 日志工具
 * 提供格式化的日志输出
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
const chalk_1 = __importDefault(require("chalk"));
class Logger {
    constructor(silent = false) {
        this.silent = silent;
    }
    /**
     * 信息日志
     */
    info(message, ...args) {
        if (this.silent)
            return;
        console.log(chalk_1.default.blue('ℹ'), message, ...args);
    }
    /**
     * 成功日志
     */
    success(message, ...args) {
        if (this.silent)
            return;
        console.log(chalk_1.default.green('✔'), message, ...args);
    }
    /**
     * 警告日志
     */
    warn(message, ...args) {
        if (this.silent)
            return;
        console.log(chalk_1.default.yellow('⚠'), message, ...args);
    }
    /**
     * 错误日志
     */
    error(message, ...args) {
        if (this.silent)
            return;
        console.error(chalk_1.default.red('✖'), message, ...args);
    }
    /**
     * 调试日志
     */
    debug(message, ...args) {
        if (this.silent || process.env.DEBUG !== 'true')
            return;
        console.log(chalk_1.default.gray('🐛'), message, ...args);
    }
    /**
     * 标题
     */
    title(message) {
        if (this.silent)
            return;
        console.log('\n' + chalk_1.default.bold.cyan('═'.repeat(50)));
        console.log(chalk_1.default.bold.cyan('  ' + message));
        console.log(chalk_1.default.bold.cyan('═'.repeat(50)) + '\n');
    }
    /**
     * 分隔线
     */
    divider() {
        if (this.silent)
            return;
        console.log(chalk_1.default.gray('─'.repeat(50)));
    }
    /**
     * 设置静默模式
     */
    setSilent(silent) {
        this.silent = silent;
    }
}
exports.Logger = Logger;
