"use strict";
/**
 * CommHub - Agent通信中心
 * 管理Agent间的消息传递和状态同步
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommHub = void 0;
const logger_1 = require("../utils/logger");
class CommHub {
    constructor() {
        this.logger = new logger_1.Logger();
        this.channels = new Map();
        this.messageHistory = [];
    }
    /**
     * 注册Agent通道
     */
    registerAgent(agentId) {
        if (!this.channels.has(agentId)) {
            this.channels.set(agentId, {
                agentId,
                messages: [],
                unreadCount: 0
            });
            this.logger.info(`📡 Agent ${agentId} 已注册到通信中心`);
        }
    }
    /**
     * 发送消息给指定Agent
     */
    sendTo(from, to, content, type = 'task') {
        const message = {
            id: this.generateMessageId(),
            from,
            to,
            type,
            content,
            timestamp: new Date()
        };
        // 保存到目标Agent的通道
        const channel = this.channels.get(to);
        if (channel) {
            channel.messages.push(message);
            channel.unreadCount++;
            this.channels.set(to, channel);
        }
        // 保存到历史记录
        this.messageHistory.push(message);
        this.logger.debug(`📨 ${from} → ${to}: ${type}`);
    }
    /**
     * 广播消息给所有Agent
     */
    broadcast(from, content, type = 'broadcast') {
        const message = {
            id: this.generateMessageId(),
            from,
            type,
            content,
            timestamp: new Date()
        };
        // 发送到所有注册的Agent
        for (const [agentId, channel] of this.channels.entries()) {
            if (agentId !== from) {
                channel.messages.push({ ...message, to: agentId });
                channel.unreadCount++;
                this.channels.set(agentId, channel);
            }
        }
        this.messageHistory.push(message);
        this.logger.debug(`📢 ${from} → ALL: ${type}`);
    }
    /**
     * 获取Agent的消息
     */
    getMessages(agentId, markAsRead = true) {
        const channel = this.channels.get(agentId);
        if (!channel)
            return [];
        const messages = [...channel.messages];
        if (markAsRead) {
            channel.unreadCount = 0;
            this.channels.set(agentId, channel);
        }
        return messages;
    }
    /**
     * 获取未读消息数
     */
    getUnreadCount(agentId) {
        const channel = this.channels.get(agentId);
        return channel?.unreadCount || 0;
    }
    /**
     * 等待特定类型的消息
     */
    async waitForMessage(agentId, predicate, timeout = 30000) {
        return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
                const messages = this.getMessages(agentId, false);
                const match = messages.find(predicate);
                if (match) {
                    clearInterval(checkInterval);
                    resolve(match);
                }
            }, 100);
            setTimeout(() => {
                clearInterval(checkInterval);
                resolve(null);
            }, timeout);
        });
    }
    /**
     * 同步状态给所有Agent
     */
    syncStatus(from, status) {
        this.broadcast(from, { type: 'status_update', status }, 'status');
    }
    /**
     * 发送任务结果
     */
    sendResult(from, to, result) {
        this.sendTo(from, to, { type: 'task_result', result }, 'result');
    }
    /**
     * 获取消息历史
     */
    getMessageHistory(filter) {
        let history = [...this.messageHistory];
        if (filter) {
            if (filter.from) {
                history = history.filter(m => m.from === filter.from);
            }
            if (filter.to) {
                history = history.filter(m => m.to === filter.to);
            }
            if (filter.type) {
                history = history.filter(m => m.type === filter.type);
            }
        }
        return history;
    }
    /**
     * 清空消息历史
     */
    clearHistory() {
        this.messageHistory = [];
        for (const [agentId, channel] of this.channels.entries()) {
            channel.messages = [];
            channel.unreadCount = 0;
            this.channels.set(agentId, channel);
        }
    }
    /**
     * 生成消息ID
     */
    generateMessageId() {
        return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
}
exports.CommHub = CommHub;
