"use strict";
/**
 * TaskRouter - 任务路由器
 * 智能分配任务给合适的Agent
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRouter = void 0;
const logger_1 = require("../utils/logger");
class TaskRouter {
    constructor() {
        this.logger = new logger_1.Logger();
        this.agentProfiles = new Map();
        this.initializeProfiles();
    }
    /**
     * 初始化Agent档案
     */
    initializeProfiles() {
        const profiles = [
            {
                id: 'watson',
                name: 'Watson',
                role: '研究分析师',
                skills: ['research', 'analysis', 'data-collection', 'market-study'],
                emoji: '🔬'
            },
            {
                id: 'picasso',
                name: 'Picasso',
                role: '创意设计师',
                skills: ['design', 'architecture', 'planning', 'ux-design'],
                emoji: '🎨'
            },
            {
                id: 'turing',
                name: 'Turing',
                role: '开发工程师',
                skills: ['coding', 'development', 'testing', 'implementation'],
                emoji: '💻'
            },
            {
                id: 'hemingway',
                name: 'Hemingway',
                role: '技术写作者',
                skills: ['writing', 'documentation', 'tutorial', 'content'],
                emoji: '📝'
            },
            {
                id: 'elon',
                name: 'Elon',
                role: '发布经理',
                skills: ['publishing', 'marketing', 'promotion', 'release'],
                emoji: '🚀'
            }
        ];
        profiles.forEach(profile => {
            this.agentProfiles.set(profile.id, profile);
        });
    }
    /**
     * 分析任务
     */
    analyzeTask(task) {
        const taskLower = task.toLowerCase();
        // 关键词匹配
        const keywords = {
            research: ['研究', '分析', '调研', '调查', '收集', 'research', 'analyze', 'study'],
            design: ['设计', '架构', '规划', '原型', 'design', 'architecture', 'plan'],
            coding: ['开发', '编写', '实现', '代码', 'dev', 'code', 'implement', 'build'],
            writing: ['文档', '写作', '教程', '说明', 'doc', 'write', 'guide'],
            publishing: ['发布', '上线', '推广', 'publish', 'release', 'deploy']
        };
        // 检测任务类型
        let detectedType = 'general';
        let maxMatches = 0;
        for (const [type, words] of Object.entries(keywords)) {
            const matches = words.filter(word => taskLower.includes(word)).length;
            if (matches > maxMatches) {
                maxMatches = matches;
                detectedType = type;
            }
        }
        // 评估复杂度
        const complexity = this.assessComplexity(task);
        // 估算时间
        const estimatedTime = this.estimateTime(detectedType, complexity);
        return {
            type: detectedType,
            complexity,
            requiredSkills: [detectedType],
            estimatedTime
        };
    }
    /**
     * 匹配最佳Agent
     */
    matchAgent(taskType, availableAgents) {
        const skillToAgent = {
            research: ['watson'],
            design: ['picasso'],
            coding: ['turing'],
            writing: ['hemingway'],
            publishing: ['elon']
        };
        const preferredAgents = skillToAgent[taskType] || [];
        // 找到第一个可用的首选Agent
        for (const agent of preferredAgents) {
            if (availableAgents.includes(agent)) {
                return agent;
            }
        }
        // 如果没有匹配的，返回第一个可用Agent
        return availableAgents.length > 0 ? availableAgents[0] : null;
    }
    /**
     * 分解复杂任务
     */
    decomposeTask(task) {
        const analysis = this.analyzeTask(task);
        const subtasks = [];
        // 根据任务类型生成子任务序列
        switch (analysis.type) {
            case 'coding':
                subtasks.push({ agent: 'picasso', subtask: `设计架构: ${task}` }, { agent: 'turing', subtask: `开发实现: ${task}` }, { agent: 'hemingway', subtask: `编写文档: ${task}` });
                break;
            case 'research':
                subtasks.push({ agent: 'watson', subtask: `市场研究: ${task}` }, { agent: 'picasso', subtask: `基于研究设计方案: ${task}` });
                break;
            case 'publishing':
                subtasks.push({ agent: 'turing', subtask: `最终测试: ${task}` }, { agent: 'hemingway', subtask: `完善文档: ${task}` }, { agent: 'elon', subtask: `发布上线: ${task}` });
                break;
            default:
                // 通用流程
                subtasks.push({ agent: 'watson', subtask: `分析需求: ${task}` }, { agent: 'picasso', subtask: `设计方案: ${task}` }, { agent: 'turing', subtask: `执行实现: ${task}` });
        }
        return subtasks;
    }
    /**
     * 获取Agent信息
     */
    getAgentInfo(agentId) {
        return this.agentProfiles.get(agentId);
    }
    /**
     * 列出所有Agent
     */
    listAgents() {
        return Array.from(this.agentProfiles.values());
    }
    /**
     * 评估任务复杂度
     */
    assessComplexity(task) {
        const indicators = {
            high: ['复杂', '系统', '平台', '框架', 'architecture', 'system', 'platform'],
            low: ['简单', '快速', '小', 'single', 'simple', 'quick']
        };
        const taskLower = task.toLowerCase();
        for (const indicator of indicators.high) {
            if (taskLower.includes(indicator))
                return 'high';
        }
        for (const indicator of indicators.low) {
            if (taskLower.includes(indicator))
                return 'low';
        }
        return 'medium';
    }
    /**
     * 估算任务时间
     */
    estimateTime(type, complexity) {
        const baseTimes = {
            research: 120,
            design: 90,
            coding: 180,
            writing: 60,
            publishing: 30
        };
        const complexityMultipliers = {
            low: 0.5,
            medium: 1,
            high: 2
        };
        const base = baseTimes[type] || 60;
        const multiplier = complexityMultipliers[complexity] || 1;
        return Math.round(base * multiplier);
    }
}
exports.TaskRouter = TaskRouter;
