// 用户数据管理系统
class UserDataManager {
    constructor() {
        this.storageKey = 'vocabularyUserData';
        this.initializeData();
    }

    // 初始化用户数据
    initializeData() {
        const savedData = localStorage.getItem(this.storageKey);
        if (savedData) {
            this.data = JSON.parse(savedData);
        } else {
            this.data = this.createNewUserData();
            this.saveData();
        }
    }

    // 创建新的用户数据结构
    createNewUserData() {
        return {
            profile: {
                username: '同学',
                avatar: 'images/default-avatar.png',
                level: 1,
                experience: 0,
                totalWords: 0,
                dailyGoal: 20,
                joinedDate: new Date().toISOString()
            },
            statistics: {
                totalStudyDays: 0,
                currentStreak: 0,
                longestStreak: 0,
                wordsLearned: {
                    easy: 0,
                    medium: 0,
                    hard: 0
                },
                testAccuracy: 0,
                totalPoints: 0,
                studyTime: 0,
                lastStudyDate: null
            },
            progress: {
                easy: {
                    total: 500,
                    learned: 0,
                    mastered: 0
                },
                medium: {
                    total: 1000,
                    learned: 0,
                    mastered: 0
                },
                hard: {
                    total: 2000,
                    learned: 0,
                    mastered: 0
                }
            },
            wordStatus: {}, // 单词学习状态: unknown, learning, reviewing, mastered
            dailyProgress: {
                date: this.getTodayString(),
                wordsStudied: 0,
                testsCompleted: 0,
                studyTime: 0,
                pointsEarned: 0
            },
            achievements: [
                {
                    id: 'first_word',
                    name: '初窥门径',
                    description: '学习第一个单词',
                    icon: '🎯',
                    unlocked: false,
                    unlockedDate: null
                },
                {
                    id: 'streak_7',
                    name: '坚持不懈',
                    description: '连续学习7天',
                    icon: '🔥',
                    unlocked: false,
                    unlockedDate: null
                },
                {
                    id: 'words_100',
                    name: '词汇达人',
                    description: '掌握100个单词',
                    icon: '📚',
                    unlocked: false,
                    unlockedDate: null
                },
                {
                    id: 'accuracy_90',
                    name: '精准射手',
                    description: '测试正确率达到90%',
                    icon: '🎯',
                    unlocked: false,
                    unlockedDate: null
                },
                {
                    id: 'points_1000',
                    name: '积分大师',
                    description: '累计获得1000积分',
                    icon: '💎',
                    unlocked: false,
                    unlockedDate: null
                }
            ],
            settings: {
                soundEnabled: true,
                reminderEnabled: true,
                studyReminder: '19:00',
                autoPlayAudio: false,
                showPhonetic: true,
                showMemoryTips: true
            }
        };
    }

    // 获取今天日期字符串
    getTodayString() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    // 保存数据到本地存储
    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    }

    // 获取用户数据
    getData() {
        return this.data;
    }

    // 更新用户资料
    updateProfile(updates) {
        Object.assign(this.data.profile, updates);
        this.saveData();
        this.notifyDataChange('profile', this.data.profile);
    }

    // 记录单词学习
    recordWordStudy(wordId, difficulty, status = 'learning') {
        // 更新单词状态
        this.data.wordStatus[wordId] = {
            status: status,
            difficulty: difficulty,
            firstStudied: this.data.wordStatus[wordId]?.firstStudied || Date.now(),
            lastStudied: Date.now(),
            reviewCount: (this.data.wordStatus[wordId]?.reviewCount || 0) + 1,
            correctCount: this.data.wordStatus[wordId]?.correctCount || 0
        };

        // 更新进度统计
        if (status === 'mastered') {
            this.data.progress[difficulty].mastered++;
        } else if (status === 'learning' || status === 'reviewing') {
            if (!this.data.wordStatus[wordId] || this.data.wordStatus[wordId].reviewCount === 1) {
                this.data.progress[difficulty].learned++;
            }
        }

        // 更新今日进度
        this.updateDailyProgress('wordsStudied', 1);

        // 更新总学习词汇数
        this.data.statistics.totalWords = Object.keys(this.data.wordStatus).length;
        this.data.statistics.wordsLearned[difficulty]++;

        // 检查成就
        this.checkAchievements();

        this.saveData();
        this.notifyDataChange('wordStudy', { wordId, difficulty, status });
    }

    // 记录测试结果
    recordTestResult(testData) {
        const { totalQuestions, correctAnswers, timeSpent, pointsEarned, testType } = testData;

        // 更新统计
        const accuracy = (correctAnswers / totalQuestions) * 100;
        this.data.statistics.testAccuracy = this.calculateWeightedAccuracy(
            this.data.statistics.testAccuracy,
            accuracy,
            this.data.statistics.testsCompleted || 0
        );

        this.data.statistics.testsCompleted = (this.data.statistics.testsCompleted || 0) + 1;
        this.data.statistics.totalPoints += pointsEarned;

        // 更新今日进度
        this.updateDailyProgress('testsCompleted', 1);
        this.updateDailyProgress('pointsEarned', pointsEarned);
        this.updateDailyProgress('studyTime', timeSpent);

        // 更新经验值和等级
        this.updateExperience(pointsEarned);

        // 检查成就
        this.checkAchievements();

        this.saveData();
        this.notifyDataChange('testResult', testData);
    }

    // 更新今日进度
    updateDailyProgress(key, value) {
        const today = this.getTodayString();

        // 如果是新的一天，重置每日进度
        if (this.data.dailyProgress.date !== today) {
            // 更新连续学习天数
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (this.data.statistics.lastStudyDate === yesterdayStr) {
                this.data.statistics.currentStreak++;
                this.data.statistics.longestStreak = Math.max(
                    this.data.statistics.longestStreak,
                    this.data.statistics.currentStreak
                );
            } else {
                this.data.statistics.currentStreak = 1;
            }

            // 重置每日进度
            this.data.dailyProgress = {
                date: today,
                wordsStudied: 0,
                testsCompleted: 0,
                studyTime: 0,
                pointsEarned: 0
            };

            this.data.statistics.totalStudyDays++;
        }

        // 更新今日数据
        this.data.dailyProgress[key] += value;
        this.data.statistics.lastStudyDate = today;
    }

    // 计算加权平均正确率
    calculateWeightedAccuracy(currentAccuracy, newAccuracy, testCount) {
        if (testCount === 0) return newAccuracy;
        return ((currentAccuracy * testCount) + newAccuracy) / (testCount + 1);
    }

    // 更新经验值和等级
    updateExperience(points) {
        this.data.profile.experience += points;

        // 计算等级 (每500经验值升一级)
        const newLevel = Math.floor(this.data.profile.experience / 500) + 1;
        if (newLevel > this.data.profile.level) {
            this.data.profile.level = newLevel;
            this.showLevelUpNotification(newLevel);
        }
    }

    // 显示升级通知
    showLevelUpNotification(newLevel) {
        // 这里可以添加升级通知的UI逻辑
        console.log(`恭喜升级到等级 ${newLevel}!`);
        this.notifyDataChange('levelUp', { level: newLevel });
    }

    // 检查成就解锁
    checkAchievements() {
        const achievements = this.data.achievements;

        // 检查第一个单词
        if (!achievements[0].unlocked && this.data.statistics.totalWords >= 1) {
            this.unlockAchievement(0);
        }

        // 检查连续学习7天
        if (!achievements[1].unlocked && this.data.statistics.currentStreak >= 7) {
            this.unlockAchievement(1);
        }

        // 检查掌握100个单词
        if (!achievements[2].unlocked && this.data.statistics.totalWords >= 100) {
            this.unlockAchievement(2);
        }

        // 检查90%正确率
        if (!achievements[3].unlocked && this.data.statistics.testAccuracy >= 90) {
            this.unlockAchievement(3);
        }

        // 检查1000积分
        if (!achievements[4].unlocked && this.data.statistics.totalPoints >= 1000) {
            this.unlockAchievement(4);
        }
    }

    // 解锁成就
    unlockAchievement(index) {
        const achievement = this.data.achievements[index];
        achievement.unlocked = true;
        achievement.unlockedDate = new Date().toISOString();

        // 奖励积分
        const bonusPoints = 50;
        this.data.statistics.totalPoints += bonusPoints;
        this.updateExperience(bonusPoints);

        this.notifyDataChange('achievement', { achievement, bonusPoints });
    }

    // 获取需要复习的单词
    getWordsForReview(difficulty = null) {
        const reviewWords = [];
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        for (const [wordId, wordData] of Object.entries(this.data.wordStatus)) {
            if (difficulty && wordData.difficulty !== difficulty) continue;

            // 使用艾宾浩斯遗忘曲线计算复习时间
            const daysSinceLastStudy = (now - wordData.lastStudied) / oneDay;
            const reviewInterval = this.calculateReviewInterval(wordData.reviewCount);

            if (daysSinceLastStudy >= reviewInterval) {
                reviewWords.push({
                    wordId,
                    ...wordData
                });
            }
        }

        return reviewWords.sort((a, b) => a.lastStudied - b.lastStudied);
    }

    // 计算复习间隔（艾宾浩斯遗忘曲线）
    calculateReviewInterval(reviewCount) {
        const intervals = [1, 2, 4, 7, 15, 30]; // 天数
        return intervals[Math.min(reviewCount, intervals.length - 1)];
    }

    // 获取学习统计
    getStudyStats(days = 7) {
        const stats = {
            dailyStats: [],
            totalWords: 0,
            totalTime: 0,
            averageAccuracy: 0,
            streak: this.data.statistics.currentStreak
        };

        // 这里可以添加更详细的统计逻辑
        return stats;
    }

    // 更新设置
    updateSettings(newSettings) {
        Object.assign(this.data.settings, newSettings);
        this.saveData();
        this.notifyDataChange('settings', this.data.settings);
    }

    // 重置数据
    resetData() {
        if (confirm('确定要重置所有学习数据吗？此操作不可恢复！')) {
            this.data = this.createNewUserData();
            this.saveData();
            this.notifyDataChange('reset', null);
            return true;
        }
        return false;
    }

    // 导出数据
    exportData() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `vocabulary_data_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }

    // 导入数据
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedData = JSON.parse(e.target.result);
                    if (this.validateImportedData(importedData)) {
                        this.data = importedData;
                        this.saveData();
                        this.notifyDataChange('import', null);
                        resolve(true);
                    } else {
                        reject(new Error('数据格式不正确'));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.readAsText(file);
        });
    }

    // 验证导入的数据格式
    validateImportedData(data) {
        const requiredKeys = ['profile', 'statistics', 'progress', 'wordStatus', 'dailyProgress', 'achievements', 'settings'];
        return requiredKeys.every(key => key in data);
    }

    // 数据变化通知
    notifyDataChange(type, data) {
        // 发出自定义事件
        const event = new CustomEvent('userDataChanged', {
            detail: { type, data }
        });
        document.dispatchEvent(event);
    }
}

// 创建全局用户数据管理器实例
const userDataManager = new UserDataManager();

// 导出管理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserDataManager;
} else {
    window.UserDataManager = UserDataManager;
    window.userDataManager = userDataManager;
}