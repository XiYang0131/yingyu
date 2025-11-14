// 词力冲刺 - 高考背单词应用
class VocabularyApp {
    constructor() {
        this.currentPage = 'home';
        this.currentWordIndex = 0;
        this.currentWords = [];
        this.testMode = null;
        this.testDifficulty = 'easy';
        this.testQuestions = [];
        this.currentQuestionIndex = 0;
        this.testScore = 0;
        this.testTimer = null;
        this.testTimeLeft = 30;

        this.init();
    }

    // 初始化应用
    init() {
        this.loadVocabulary();
        this.setupEventListeners();
        this.updateUI();
        this.initializeNavigation();
        this.setupDataListeners();
    }

    // 加载词汇数据
    loadVocabulary() {
        // 这里会加载实际的词汇数据
        this.currentWords = this.getWordsByDifficulty('easy');
    }

    // 设置事件监听器
    setupEventListeners() {
        // 导航按钮
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.getAttribute('href').substring(1);
                this.navigateToPage(page);
            });
        });

        // 底部导航
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('href').substring(1);
                this.navigateToPage(page);
            });
        });

        // 快速开始按钮
        document.getElementById('start-learning').addEventListener('click', () => {
            this.navigateToPage('study');
            this.startLearningMode();
        });

        document.getElementById('start-test').addEventListener('click', () => {
            this.navigateToPage('test');
        });

        document.getElementById('review-words').addEventListener('click', () => {
            this.navigateToPage('study');
            this.startReviewMode();
        });

        // 学习控制按钮
        document.getElementById('prev-word').addEventListener('click', () => {
            this.previousWord();
        });

        document.getElementById('next-word').addEventListener('click', () => {
            this.nextWord();
        });

        document.getElementById('mark-known').addEventListener('click', () => {
            this.markWordAsKnown();
        });

        document.getElementById('mark-unknown').addEventListener('click', () => {
            this.markWordAsUnknown();
        });

        // 难度选择
        document.getElementById('difficulty').addEventListener('change', (e) => {
            this.changeDifficulty(e.target.value);
        });

        // 学习模式选择
        document.querySelectorAll('.mode-card').forEach(card => {
            card.addEventListener('click', () => {
                this.selectStudyMode(card.dataset.mode);
            });
        });

        // 测试模式选择
        document.querySelectorAll('.test-mode-card').forEach(card => {
            card.addEventListener('click', () => {
                this.selectTestMode(card.dataset.type);
            });
        });

        // 测试难度选择
        document.getElementById('test-difficulty').addEventListener('change', (e) => {
            this.testDifficulty = e.target.value;
        });

        document.getElementById('start-test-btn').addEventListener('click', () => {
            this.startTest();
        });

        // 测试控制
        document.getElementById('submit-answer').addEventListener('click', () => {
            this.submitAnswer();
        });

        document.getElementById('skip-question').addEventListener('click', () => {
            this.skipQuestion();
        });

        // 测试结果操作
        document.getElementById('restart-test').addEventListener('click', () => {
            this.restartTest();
        });

        document.getElementById('review-mistakes').addEventListener('click', () => {
            this.reviewMistakes();
        });

        // 答案输入框回车提交
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.classList.contains('answer-input')) {
                this.submitAnswer();
            }
        });

        // 音频播放
        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.playWordAudio();
            });
        });

        // 设置变更
        document.querySelectorAll('.setting-select, .setting-item input').forEach(element => {
            element.addEventListener('change', (e) => {
                this.updateSetting(e.target);
            });
        });
    }

    // 设置数据监听器
    setupDataListeners() {
        // 监听用户数据变化
        document.addEventListener('userDataChanged', (e) => {
            this.updateUI();
            this.showNotification(e.detail.type, e.detail.data);
        });
    }

    // 初始化导航
    initializeNavigation() {
        // 设置初始页面
        this.navigateToPage('home');
    }

    // 页面导航
    navigateToPage(pageName) {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        const targetPage = document.getElementById(pageName);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageName;
        }

        // 更新导航状态
        this.updateNavigationState(pageName);
    }

    // 更新导航状态
    updateNavigationState(pageName) {
        // 更新桌面导航
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageName}`) {
                link.classList.add('active');
            }
        });

        // 更新移动端导航
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${pageName}`) {
                item.classList.add('active');
            }
        });
    }

    // 更新UI
    updateUI() {
        this.updateUserStats();
        this.updateProgressBars();
        this.updateRankings();
        this.updateProfile();
    }

    // 更新用户统计
    updateUserStats() {
        if (!window.userDataManager) return;

        const userData = window.userDataManager.getData();
        const stats = userData.statistics;

        // 更新首页统计
        const todayProgress = userData.dailyProgress;
        document.querySelector('.stat-card:nth-child(1) .stat-value').innerHTML =
            `${todayProgress.wordsStudied} <span>个单词</span>`;
        document.querySelector('.stat-card:nth-child(2) .stat-value').innerHTML =
            `${stats.currentStreak} <span>天</span>`;
        document.querySelector('.stat-card:nth-child(3) .stat-value').innerHTML =
            `${stats.totalWords} <span>个</span>`;

        // 更新用户信息
        document.querySelector('.username').textContent = userData.profile.username;
        document.querySelector('.user-level').textContent = `Lv.${userData.profile.level}`;
        document.querySelector('.points-value').textContent = stats.totalPoints;
    }

    // 更新进度条
    updateProgressBars() {
        if (!window.userDataManager) return;

        const userData = window.userDataManager.getData();
        const progress = userData.progress;

        // 更新各难度进度
        const difficulties = ['easy', 'medium', 'hard'];
        const levels = ['初级', '中级', '高级'];

        difficulties.forEach((diff, index) => {
            const percentage = (progress[diff].learned / progress[diff].total) * 100;
            const progressFill = document.querySelectorAll('.progress-fill')[index];
            const progressText = document.querySelectorAll('.progress-header span:last-child')[index];

            if (progressFill) {
                progressFill.style.width = `${percentage}%`;
            }
            if (progressText) {
                progressText.textContent = `${progress[diff].learned}/${progress[diff].total}`;
            }
        });
    }

    // 更新排行榜
    updateRankings() {
        // 这里可以从服务器获取排行榜数据
        // 目前使用模拟数据
    }

    // 更新个人资料
    updateProfile() {
        if (!window.userDataManager) return;

        const userData = window.userDataManager.getData();
        const profile = userData.profile;
        const stats = userData.statistics;

        // 更新个人中心信息
        const profileTitle = document.querySelector('#profile h2');
        if (profileTitle) {
            profileTitle.textContent = profile.username;
        }

        const profileLevel = document.querySelector('.level');
        if (profileLevel) {
            const expNeeded = profile.level * 500;
            const expProgress = ((profile.experience % 500) / 500) * 100;
            profileLevel.innerHTML = `Lv.${profile.level} ${this.getLevelName(profile.level)}<br>
                <span class="exp">经验值：${profile.experience % 500}/500</span>`;
        }

        // 更新统计卡片
        this.updateProfileStats(stats);
        this.updateAchievements(userData.achievements);
    }

    // 更新个人资料统计
    updateProfileStats(stats) {
        const statCards = document.querySelectorAll('#profile .stat-card');
        if (statCards.length >= 4) {
            statCards[0].querySelector('.stat-value').innerHTML = `${stats.totalStudyDays} <span>天</span>`;
            statCards[1].querySelector('.stat-value').innerHTML = `${stats.totalWords} <span>个</span>`;
            statCards[2].querySelector('.stat-value').innerHTML = `${stats.testAccuracy.toFixed(1)}%`;
            statCards[3].querySelector('.stat-value').innerHTML = `${stats.totalPoints} <span>分</span>`;
        }
    }

    // 更新成就显示
    updateAchievements(achievements) {
        const achievementGrid = document.querySelector('.achievements-grid');
        if (!achievementGrid) return;

        achievementGrid.innerHTML = achievements.map(achievement => `
            <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${achievement.icon}</div>
                <h4>${achievement.name}</h4>
                <p>${achievement.description}</p>
                ${achievement.unlocked ?
                    `<div class="achievement-date">${new Date(achievement.unlockedDate).toLocaleDateString()}</div>` :
                    `<div class="achievement-progress">进行中...</div>`
                }
            </div>
        `).join('');
    }

    // 获取等级名称
    getLevelName(level) {
        const levelNames = [
            '新手', '初学者', '入门', '基础', '进阶',
            '中级', '熟练', '高级', '精通', '专家'
        ];
        return levelNames[Math.min(level - 1, levelNames.length - 1)];
    }

    // 开始学习模式
    startLearningMode() {
        const difficulty = document.getElementById('difficulty').value;
        this.currentWords = this.getWordsByDifficulty(difficulty);
        this.currentWordIndex = 0;
        this.showCurrentWord();
        this.updateStudyProgress();
    }

    // 开始复习模式
    startReviewMode() {
        if (window.userDataManager) {
            const reviewWords = window.userDataManager.getWordsForReview();
            if (reviewWords.length > 0) {
                this.currentWords = reviewWords.map(wordId =>
                    this.findWordById(wordId.wordId)
                ).filter(Boolean);
            } else {
                this.showMessage('提示', '暂无需要复习的单词！');
                return;
            }
        } else {
            this.currentWords = this.getWordsByDifficulty('easy').slice(0, 10);
        }

        this.currentWordIndex = 0;
        this.showCurrentWord();
        this.updateStudyProgress();
    }

    // 根据难度获取单词
    getWordsByDifficulty(difficulty) {
        if (window.vocabularyDB && window.vocabularyDB[difficulty]) {
            return window.vocabularyDB[difficulty];
        }

        // 如果没有数据库，返回示例单词
        return this.getSampleWords(difficulty);
    }

    // 获取示例单词
    getSampleWords(difficulty) {
        const samples = {
            easy: [
                { word: 'hello', phonetic: '[həˈləʊ]', cnMeaning: '你好', enMeaning: 'used as a greeting', category: '感叹词' },
                { word: 'world', phonetic: '[wɜːld]', cnMeaning: '世界', enMeaning: 'the earth', category: '名词' },
                { word: 'study', phonetic: '[ˈstʌdi]', cnMeaning: '学习', enMeaning: 'to learn', category: '动词' }
            ],
            medium: [
                { word: 'achieve', phonetic: '[əˈtʃiːv]', cnMeaning: '实现', enMeaning: 'to reach a goal', category: '动词' },
                { word: 'knowledge', phonetic: '[ˈnɒlɪdʒ]', cnMeaning: '知识', enMeaning: 'information', category: '名词' }
            ],
            hard: [
                { word: 'accomplish', phonetic: '[əˈkʌmplɪʃ]', cnMeaning: '完成', enMeaning: 'to finish', category: '动词' },
                { word: 'sophisticated', phonetic: '[səˈfɪstɪkeɪtɪd]', cnMeaning: '复杂的', enMeaning: 'complex', category: '形容词' }
            ]
        };

        return samples[difficulty] || samples.easy;
    }

    // 根据ID查找单词
    findWordById(wordId) {
        if (!window.vocabularyDB) return null;

        for (const difficulty of ['easy', 'medium', 'hard']) {
            const word = window.vocabularyDB[difficulty].find(w => w.id === parseInt(wordId));
            if (word) return word;
        }
        return null;
    }

    // 显示当前单词
    showCurrentWord() {
        if (this.currentWords.length === 0) {
            this.showMessage('学习完成', '恭喜你完成了本次学习！');
            this.navigateToPage('home');
            return;
        }

        const word = this.currentWords[this.currentWordIndex];
        const wordCard = document.querySelector('.word-card');

        if (wordCard) {
            wordCard.querySelector('.word-text').textContent = word.word;
            wordCard.querySelector('.word-phonetic').textContent = word.phonetic;
            wordCard.querySelector('.meaning-cn').textContent = word.cnMeaning;
            wordCard.querySelector('.meaning-en').textContent = word.enMeaning;
            wordCard.querySelector('.word-category').textContent = word.category;

            // 更新例句
            const examplesContainer = wordCard.querySelector('.word-examples');
            if (word.examples && word.examples.length > 0) {
                examplesContainer.innerHTML = `
                    <h4>例句：</h4>
                    ${word.examples.map(example => `
                        <div class="example-item">
                            <p class="example-en">${example.en}</p>
                            <p class="example-cn">${example.cn}</p>
                        </div>
                    `).join('')}
                `;
            }

            // 更新记忆技巧
            const tipsContainer = wordCard.querySelector('.word-memory-tips');
            if (word.memoryTips) {
                tipsContainer.innerHTML = `
                    <h4>记忆技巧：</h4>
                    <p>${word.memoryTips}</p>
                `;
            }
        }

        // 更新按钮状态
        this.updateStudyControls();
    }

    // 更新学习控制按钮
    updateStudyControls() {
        const prevBtn = document.getElementById('prev-word');
        const nextBtn = document.getElementById('next-word');

        if (prevBtn) {
            prevBtn.disabled = this.currentWordIndex === 0;
        }
        if (nextBtn) {
            nextBtn.disabled = this.currentWordIndex === this.currentWords.length - 1;
        }
    }

    // 更新学习进度
    updateStudyProgress() {
        const progressText = document.getElementById('progress-text');
        const progressBar = document.getElementById('study-progress-bar');

        if (progressText) {
            progressText.textContent = `${this.currentWordIndex + 1}/${this.currentWords.length}`;
        }
        if (progressBar) {
            const percentage = ((this.currentWordIndex + 1) / this.currentWords.length) * 100;
            progressBar.style.width = `${percentage}%`;
        }
    }

    // 上一个单词
    previousWord() {
        if (this.currentWordIndex > 0) {
            this.currentWordIndex--;
            this.showCurrentWord();
            this.updateStudyProgress();
        }
    }

    // 下一个单词
    nextWord() {
        if (this.currentWordIndex < this.currentWords.length - 1) {
            this.currentWordIndex++;
            this.showCurrentWord();
            this.updateStudyProgress();
        }
    }

    // 标记单词为已认识
    markWordAsKnown() {
        const word = this.currentWords[this.currentWordIndex];
        if (word && window.userDataManager) {
            window.userDataManager.recordWordStudy(word.id, this.getDifficultyFromWord(word), 'mastered');
        }

        this.showWordFeedback('认识！', 'success');
        setTimeout(() => {
            this.nextWord();
        }, 1000);
    }

    // 标记单词为不认识
    markWordAsUnknown() {
        const word = this.currentWords[this.currentWordIndex];
        if (word && window.userDataManager) {
            window.userDataManager.recordWordStudy(word.id, this.getDifficultyFromWord(word), 'learning');
        }

        this.showWordFeedback('需要加强记忆！', 'warning');
        setTimeout(() => {
            this.nextWord();
        }, 1000);
    }

    // 获取单词难度
    getDifficultyFromWord(word) {
        // 根据单词ID判断难度
        if (word.id >= 200) return 'hard';
        if (word.id >= 100) return 'medium';
        return 'easy';
    }

    // 显示单词反馈
    showWordFeedback(message, type) {
        // 播放音效
        if (window.audioManager) {
            if (type === 'success') {
                window.audioManager.playSound('correct', 0.4);
            } else if (type === 'warning' || type === 'error') {
                window.audioManager.playSound('error', 0.3);
            }
        }

        // 创建反馈元素
        const feedback = document.createElement('div');
        feedback.className = `word-feedback ${type}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#ff9800'};
            color: white;
            padding: 20px 40px;
            border-radius: 10px;
            font-size: 18px;
            font-weight: bold;
            z-index: 3000;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            animation: fadeInOut 1.5s ease;
        `;

        document.body.appendChild(feedback);

        setTimeout(() => {
            if (document.body.contains(feedback)) {
                document.body.removeChild(feedback);
            }
        }, 1500);
    }

    // 改变难度
    changeDifficulty(difficulty) {
        this.currentWords = this.getWordsByDifficulty(difficulty);
        this.currentWordIndex = 0;
        this.showCurrentWord();
        this.updateStudyProgress();
    }

    // 选择学习模式
    selectStudyMode(mode) {
        document.querySelectorAll('.mode-card').forEach(card => {
            card.classList.remove('active');
        });
        document.querySelector(`[data-mode="${mode}"]`).classList.add('active');

        // 根据模式加载不同的单词
        switch(mode) {
            case 'learning':
                this.startLearningMode();
                break;
            case 'review':
                this.startReviewMode();
                break;
            case 'memory':
                this.startMemoryMode();
                break;
        }
    }

    // 开始记忆模式
    startMemoryMode() {
        // 实现记忆强化模式
        this.startLearningMode();
    }

    // 选择测试模式
    selectTestMode(mode) {
        document.querySelectorAll('.test-mode-card').forEach(card => {
            card.classList.remove('active');
        });

        const selectedCard = document.querySelector(`[data-type="${mode}"]`);
        if (selectedCard) {
            selectedCard.classList.add('active');
            this.testMode = mode;

            // 添加视觉反馈
            this.showTestModeFeedback(mode);
        } else {
            console.error(`Test mode card with data-type="${mode}" not found`);
        }
    }

    // 显示测试模式选择反馈
    showTestModeFeedback(mode) {
        const modeNames = {
            'spelling': '拼写测试',
            'meaning': '词义选择',
            'listening': '听力测试',
            'filling': '选词填空'
        };

        const modeEmojis = {
            'spelling': '✏️',
            'meaning': '📝',
            'listening': '🎧',
            'filling': '🔤'
        };

        // 创建临时提示
        const feedback = document.createElement('div');
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #4caf50, #66bb6a);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: bold;
            z-index: 2000;
            box-shadow: 0 4px 20px rgba(76, 175, 80, 0.3);
            animation: slideInRight 0.3s ease;
        `;
        feedback.innerHTML = `${modeEmojis[mode]} 已选择：${modeNames[mode]}`;

        document.body.appendChild(feedback);

        // 播放选择音效
        if (window.audioManager) {
            window.audioManager.playSound('click', 0.3);
        }

        setTimeout(() => {
            if (document.body.contains(feedback)) {
                feedback.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (document.body.contains(feedback)) {
                        document.body.removeChild(feedback);
                    }
                }, 300);
            }
        }, 2000);
    }

    // 开始测试
    startTest() {
        if (!this.testMode) {
            this.showMessage('提示', '请先选择测试模式！');
            return;
        }

        // 使用选择的难度，如果没有则默认为easy
        const difficulty = this.testDifficulty || document.getElementById('test-difficulty').value;

        // 确认开始测试
        const modeNames = {
            'spelling': '拼写测试',
            'meaning': '词义选择',
            'listening': '听力测试',
            'filling': '选词填空'
        };

        const difficultyNames = {
            'easy': '初级',
            'medium': '中级',
            'hard': '高级'
        };

        this.showMessage(
            '确认开始',
            `即将开始${difficultyNames[difficulty]}${modeNames[this.testMode]}，共10道题。\n\n准备好后点击确定开始测试！`,
            () => {
                this.generateTestQuestions(difficulty);
                this.currentQuestionIndex = 0;
                this.testScore = 0;
                this.showTestQuestion();
                this.startTestTimer();

                // 切换到测试区域
                document.getElementById('test-setup').style.display = 'none';
                document.getElementById('test-area').style.display = 'block';
            }
        );
    }

    // 生成测试题目
    generateTestQuestions(difficulty) {
        // 使用传入的难度参数，如果没有则从学习页面获取
        const testDifficulty = difficulty || document.getElementById('difficulty').value;
        const allWords = this.getWordsByDifficulty(testDifficulty);
        const questionCount = 10;

        // 确保有足够的单词
        if (allWords.length < questionCount) {
            this.showMessage('提示', `当前难度级别词汇不足，需要至少${questionCount}个单词！`);
            return;
        }

        // 随机选择单词
        const selectedWords = this.shuffleArray([...allWords]).slice(0, questionCount);

        this.testQuestions = selectedWords.map((word, index) => {
            return this.createQuestion(word, this.testMode, index);
        });

        // 显示题目生成成功反馈
        if (window.audioManager) {
            window.audioManager.playSound('achievement', 0.3);
        }
    }

    // 创建测试题目
    createQuestion(word, mode, index) {
        switch(mode) {
            case 'spelling':
                return {
                    type: 'spelling',
                    question: '请拼写以下单词：',
                    wordText: word.cnMeaning,
                    correctAnswer: word.word.toLowerCase(),
                    word: word,
                    index: index
                };

            case 'meaning':
                const meaningOptions = this.generateOptions(word, allWords => allWords.cnMeaning);
                return {
                    type: 'meaning',
                    question: '请选择单词的正确含义：',
                    wordText: word.word,
                    wordPhonetic: word.phonetic,
                    options: meaningOptions,
                    correctAnswer: word.cnMeaning,
                    word: word,
                    index: index
                };

            case 'listening':
                const listeningOptions = this.generateOptions(word, allWords => allWords.word);
                return {
                    type: 'listening',
                    question: '请听音选择正确单词：',
                    wordPhonetic: word.phonetic,
                    options: listeningOptions,
                    correctAnswer: word.word,
                    word: word,
                    index: index
                };

            case 'filling':
                // 为填空题生成选项，包括正确答案和一些干扰项
                const fillOptions = this.generateFillingOptions(word);
                return {
                    type: 'filling',
                    question: '请在句子中填入正确的单词：',
                    sentence: this.createFillSentence(word),
                    options: fillOptions,
                    correctAnswer: word.word,
                    word: word,
                    index: index
                };

            default:
                return this.createQuestion(word, 'spelling', index);
        }
    }

    // 生成选择题选项
    generateOptions(correctWord, getValue) {
        // 优先使用测试页面的难度选择器，如果没有则使用学习页面的
        const difficulty = document.getElementById('test-difficulty')?.value ||
                          document.getElementById('difficulty')?.value || 'easy';
        const allWords = this.getWordsByDifficulty(difficulty);
        const correctValue = getValue([correctWord])[0];

        // 获取其他选项
        const otherWords = allWords.filter(w => w.id !== correctWord.id);
        const randomWords = this.shuffleArray(otherWords).slice(0, 3);
        const otherValues = randomWords.map(w => getValue([w])[0]);

        // 组合所有选项并打乱
        const allOptions = [correctValue, ...otherValues];
        return this.shuffleArray(allOptions);
    }

    // 生成填空题选项
    generateFillingOptions(correctWord) {
        // 优先使用测试页面的难度选择器，如果没有则使用学习页面的
        const difficulty = document.getElementById('test-difficulty')?.value ||
                          document.getElementById('difficulty')?.value || 'easy';
        const allWords = this.getWordsByDifficulty(difficulty);

        // 获取相同词性的干扰词
        const sameTypeWords = allWords.filter(w =>
            w.id !== correctWord.id &&
            w.category === correctWord.category
        );

        // 如果没有相同词性的词，就使用所有词
        const distractorWords = sameTypeWords.length >= 3 ?
            sameTypeWords : allWords.filter(w => w.id !== correctWord.id);

        // 随机选择3个干扰词
        const randomDistractors = this.shuffleArray(distractorWords).slice(0, 3);
        const distractorValues = randomDistractors.map(w => w.word);

        // 组合所有选项并打乱
        const allOptions = [correctWord.word, ...distractorValues];
        return this.shuffleArray(allOptions);
    }

    // 创建填空题句子
    createFillSentence(word) {
        // 根据单词创建合适的填空句子，用空格代替答案
        const sentenceTemplates = {
            'achieve': [
                'If you work hard, you will _____ your goals.',
                'She wants to _____ success in her career.',
                '_____ is possible through determination and effort.'
            ],
            'believe': [
                'I _____ that you can do anything you set your mind to.',
                'We must _____ in ourselves and our abilities.',
                'It\'s important to _____ in your dreams.'
            ],
            'knowledge': [
                '_____ is power and the key to success.',
                'She has extensive _____ of history and literature.',
                'We gain _____ through reading and experience.'
            ],
            'environment': [
                'We must protect our _____ for future generations.',
                'The school _____ is very supportive and friendly.',
                'A clean _____ is essential for good health.'
            ],
            'education': [
                '_____ is the foundation of personal and professional growth.',
                'Quality _____ should be accessible to everyone.',
                'She received an excellent _____ at a prestigious university.'
            ],
            'important': [
                'It\'s very _____ to study regularly for exams.',
                'Family is the most _____ thing in my life.',
                'Time management is an _____ skill for students.'
            ],
            'different': [
                'People have _____ opinions on this controversial topic.',
                'She likes to try _____ kinds of food from around the world.',
                'Every student has a _____ learning style.'
            ],
            'successful': [
                'Hard work and dedication lead to _____ results.',
                'She became a _____ businesswoman through determination.',
                'To be _____, you need to set clear goals.'
            ],
            'necessary': [
                'It\'s _____ to practice English every day.',
                'Water is _____ for all living things.',
                'A good dictionary is _____ for language learning.'
            ],
            'default': [
                'Learning new words is _____ for language improvement.',
                'The teacher asked us to use this word in a _____.',
                '_____ practice helps reinforce vocabulary.',
                'It\'s _____ to understand the meaning of new words.',
                'This word can be used to express _____.'
            ],
            // 扩展词汇模板
            'adapt': [
                'Animals must _____ to their environment to survive.',
                'It takes time to _____ to a new school.',
                'We need to _____ our strategies to changing circumstances.'
            ],
            'analyze': [
                'Scientists _____ the data to find patterns.',
                'Let\'s _____ the problem carefully before making a decision.',
                'The teacher asked us to _____ the poem in class.'
            ],
            'appreciate': [
                'I really _____ your help with this project.',
                'We should _____ the beauty of nature.',
                'Students learn to _____ classical music in music class.'
            ],
            'approach': [
                'We need a new _____ to solve this complex problem.',
                'Winter is _____, so we should prepare warm clothes.',
                'The teacher\'s _____ to teaching is very effective.'
            ],
            'benefit': [
                'Exercise has many health _____.',
                'This project will _____ the entire community.',
                'The main _____ of reading is vocabulary expansion.'
            ],
            'challenge': [
                'Learning a new language is a big _____.',
                'She decided to _____ the traditional views.',
                'Overcoming _____ helps us grow stronger.'
            ],
            'concentrate': [
                'Please _____ on your studies during the exam.',
                'It\'s hard to _____ in a noisy environment.',
                'You need to _____ to solve this puzzle.'
            ],
            'consequence': [
                'You must face the _____ of your actions.',
                'The environmental _____ of pollution are severe.',
                'Every decision has its _____.'
            ],
            'determine': [
                'Hard work will _____ your success.',
                'We need to _____ the best course of action.',
                'The experiment will _____ the effectiveness of the treatment.'
            ],
            'efficient': [
                'We need an _____ system to manage our time.',
                'She is an _____ and productive worker.',
                '_____ methods save time and resources.'
            ],
            'abandon': [
                'They had to _____ their car in the snow.',
                'Never _____ hope when facing difficulties.',
                'Don\'t _____ your dreams, keep pursuing them.'
            ],
            'ability': [
                'She has the _____ to solve complex problems.',
                'His _____ in mathematics is outstanding.',
                'Practice improves your _____ to speak English.'
            ],
            'absent': [
                'Why were you _____ from school yesterday?',
                'An _____ look appeared on his face.',
                'Love was _____ from their relationship.'
            ],
            'absolute': [
                'I have _____ confidence in your abilities.',
                'The silence in the room was _____.',
                '_____ power can corrupt absolutely.'
            ],
            'abstract': [
                'Love and happiness are _____ concepts.',
                'She enjoys _____ art with geometric shapes.',
                'Philosophy deals with _____ ideas.'
            ],
            'academic': [
                'She has excellent _____ performance.',
                'The _____ year begins in September.',
                '_____ success requires dedication and hard work.'
            ],
            'accept': [
                'I _____ your apology sincerely.',
                'She _____ the job offer immediately.',
                'Learn to _____ yourself as you are.'
            ],
            'access': [
                'Students have _____ to the library resources.',
                'I can\'t _____ my email account.',
                '_____ to education is a basic right.'
            ],
            'accident': [
                'There was a car _____ on the highway.',
                'I met my best friend by _____.',
                'Industrial _____ can be prevented with safety measures.'
            ]
        };

        // 获取该单词的模板，如果没有则使用默认模板
        const templates = sentenceTemplates[word.word] || sentenceTemplates['default'];
        const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

        // 确保句子中确实包含答案的位置
        if (randomTemplate.includes('_____')) {
            return randomTemplate;
        } else {
            // 如果模板没有空格，创建一个通用模板
            return `The word "${word.cnMeaning}" can be used as: _____ in this sentence.`;
        }
    }

    // 打乱数组
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // 显示测试题目
    showTestQuestion() {
        if (this.currentQuestionIndex >= this.testQuestions.length) {
            this.endTest();
            return;
        }

        const question = this.testQuestions[this.currentQuestionIndex];
        this.displayQuestion(question);
        this.updateTestProgress();
        this.resetTestTimer();
    }

    // 显示题目
    displayQuestion(question) {
        const questionCard = document.querySelector('.question-card');

        // 更新题目类型和进度
        questionCard.querySelector('.question-type').textContent = this.getTestTypeLabel(question.type);
        document.getElementById('current-question').textContent = question.index + 1;

        // 根据题目类型显示内容
        const questionContent = questionCard.querySelector('.question-content');

        switch(question.type) {
            case 'spelling':
                questionContent.innerHTML = `
                    <h3>${question.question}</h3>
                    <p class="question-text">${question.wordText}</p>
                    <input type="text" class="answer-input" placeholder="请输入英文单词" autofocus>
                `;
                break;

            case 'meaning':
                questionContent.innerHTML = `
                    <h3>${question.question}</h3>
                    <div class="word-display">
                        <p class="question-text word">${question.wordText}</p>
                        <p class="word-phonetic">${question.wordPhonetic}</p>
                        <button class="btn btn-secondary audio-btn" onclick="app.playTestAudio()">🔊 播放发音</button>
                    </div>
                    <div class="options-container">
                        ${question.options.map((option, index) => `
                            <label class="option-label">
                                <input type="radio" name="answer" value="${option}">
                                <span class="option-text">${option}</span>
                            </label>
                        `).join('')}
                    </div>
                `;
                break;

            case 'listening':
                questionContent.innerHTML = `
                    <h3>${question.question}</h3>
                    <p class="question-text">${question.wordPhonetic}</p>
                    <button class="btn btn-secondary audio-btn" onclick="app.playTestAudio()">🔊 播放发音</button>
                    <div class="options-container">
                        ${question.options.map((option, index) => `
                            <label class="option-label">
                                <input type="radio" name="answer" value="${option}">
                                <span class="option-text">${option}</span>
                            </label>
                        `).join('')}
                    </div>
                `;
                break;

            case 'filling':
                questionContent.innerHTML = `
                    <h3>${question.question}</h3>
                    <p class="question-text">${question.sentence}</p>
                    <div class="options-container">
                        ${question.options.map((option, index) => `
                            <label class="option-label">
                                <input type="radio" name="answer" value="${option}">
                                <span class="option-text">${option}</span>
                            </label>
                        `).join('')}
                    </div>
                `;
                break;
        }

        // 添加选项样式
        if (question.type === 'meaning' || question.type === 'listening' || question.type === 'filling') {
            const style = document.createElement('style');
            style.textContent = `
                .options-container {
                    margin-top: 20px;
                }
                .option-label {
                    display: block;
                    padding: 12px 16px;
                    margin: 10px 0;
                    background: #f8f9fa;
                    border: 2px solid #e9ecef;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .option-label:hover {
                    background: #e9ecef;
                    border-color: #667eea;
                }
                .option-label input[type="radio"] {
                    margin-right: 10px;
                }
                .option-label:has(input:checked) {
                    background: rgba(102, 126, 234, 0.1);
                    border-color: #667eea;
                }
            `;
            document.head.appendChild(style);
        }
    }

    // 获取测试类型标签
    getTestTypeLabel(type) {
        const labels = {
            'spelling': '拼写测试',
            'meaning': '词义选择',
            'listening': '听力测试',
            'filling': '选词填空'
        };
        return labels[type] || '测试';
    }

    // 更新测试进度
    updateTestProgress() {
        document.getElementById('test-score').textContent = this.testScore;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
    }

    // 开始测试计时器
    startTestTimer() {
        this.testTimeLeft = 30;
        this.testTimer = setInterval(() => {
            this.testTimeLeft--;
            document.getElementById('timer').textContent = this.testTimeLeft;

            if (this.testTimeLeft <= 0) {
                this.submitAnswer();
            }
        }, 1000);
    }

    // 重置测试计时器
    resetTestTimer() {
        if (this.testTimer) {
            clearInterval(this.testTimer);
        }
        this.startTestTimer();
    }

    // 提交答案
    submitAnswer() {
        const question = this.testQuestions[this.currentQuestionIndex];
        let userAnswer = '';

        // 获取用户答案
        if (question.type === 'meaning' || question.type === 'listening') {
            const selectedOption = document.querySelector('input[name="answer"]:checked');
            userAnswer = selectedOption ? selectedOption.value : '';
        } else {
            userAnswer = document.querySelector('.answer-input').value.trim().toLowerCase();
        }

        // 检查答案
        const isCorrect = this.checkAnswer(userAnswer, question.correctAnswer);

        if (isCorrect) {
            this.testScore += 10;
            this.showQuestionFeedback('正确！', 'success');
        } else {
            this.showQuestionFeedback(`错误！正确答案是：${question.correctAnswer}`, 'error');
        }

        // 记录题目结果
        question.userAnswer = userAnswer;
        question.isCorrect = isCorrect;

        // 延迟后进入下一题
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.showTestQuestion();
        }, 2000);
    }

    // 检查答案
    checkAnswer(userAnswer, correctAnswer) {
        return userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    }

    // 显示题目反馈
    showQuestionFeedback(message, type) {
        const questionCard = document.querySelector('.question-card');
        const feedback = document.createElement('div');
        feedback.className = `question-feedback ${type}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${type === 'success' ? '#4caf50' : '#f44336'};
            color: white;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
            z-index: 10;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;

        questionCard.style.position = 'relative';
        questionCard.appendChild(feedback);

        setTimeout(() => {
            if (questionCard.contains(feedback)) {
                questionCard.removeChild(feedback);
            }
        }, 1500);
    }

    // 跳过题目
    skipQuestion() {
        const question = this.testQuestions[this.currentQuestionIndex];
        question.userAnswer = '';
        question.isCorrect = false;

        this.currentQuestionIndex++;
        this.showTestQuestion();
    }

    // 结束测试
    endTest() {
        if (this.testTimer) {
            clearInterval(this.testTimer);
        }

        // 计算测试结果
        const totalQuestions = this.testQuestions.length;
        const correctAnswers = this.testQuestions.filter(q => q.isCorrect).length;
        const accuracy = (correctAnswers / totalQuestions) * 100;
        const pointsEarned = this.calculateTestPoints(correctAnswers, totalQuestions);

        // 记录测试结果
        if (window.userDataManager) {
            window.userDataManager.recordTestResult({
                totalQuestions,
                correctAnswers,
                timeSpent: (totalQuestions * 30 - this.testTimeLeft) * 1000,
                pointsEarned,
                testType: this.testMode
            });
        }

        // 显示测试结果
        this.showTestResult({
            score: this.testScore,
            totalQuestions,
            correctAnswers,
            accuracy,
            pointsEarned
        });
    }

    // 计算测试积分
    calculateTestPoints(correctAnswers, totalQuestions) {
        const basePoints = correctAnswers * 5;
        const accuracyBonus = (correctAnswers / totalQuestions) > 0.8 ? 20 : 0;
        return basePoints + accuracyBonus;
    }

    // 显示测试结果
    showTestResult(result) {
        // 隐藏测试区域，显示结果区域
        document.getElementById('test-area').style.display = 'none';
        document.getElementById('test-result').style.display = 'block';

        // 更新结果显示
        document.querySelector('.score-number').textContent = result.score;
        document.querySelector('.result-stats').innerHTML = `
            <div class="stat-item">
                <span>正确题数</span>
                <span class="correct">${result.correctAnswers}/${result.totalQuestions}</span>
            </div>
            <div class="stat-item">
                <span>正确率</span>
                <span>${result.accuracy.toFixed(1)}%</span>
            </div>
            <div class="stat-item">
                <span>获得积分</span>
                <span class="points">+${result.pointsEarned} 💎</span>
            </div>
        `;
    }

    // 重新开始测试
    restartTest() {
        document.getElementById('test-result').style.display = 'none';
        document.getElementById('test-setup').style.display = 'block';
        this.testQuestions = [];
        this.currentQuestionIndex = 0;
        this.testScore = 0;
    }

    // 查看错题
    reviewMistakes() {
        const mistakes = this.testQuestions.filter(q => !q.isCorrect);

        if (mistakes.length === 0) {
            this.showMessage('恭喜', '你没有错题！');
            return;
        }

        // 这里可以实现错题复习功能
        let mistakeContent = '<h3>错题复习</h3>';
        mistakes.forEach(question => {
            mistakeContent += `
                <div class="mistake-item">
                    <p><strong>题目：</strong>${question.wordText || question.word}</p>
                    <p><strong>你的答案：</strong>${question.userAnswer || '未作答'}</p>
                    <p><strong>正确答案：</strong>${question.correctAnswer}</p>
                </div>
            `;
        });

        this.showMessage('错题复习', mistakeContent);
    }

    // 播放单词音频
    async playWordAudio() {
        if (window.audioManager) {
            try {
                const word = document.querySelector('.word-text')?.textContent;
                if (word) {
                    await window.audioManager.speakWord(word);
                    // 播放音效反馈
                    window.audioManager.playSound('click', 0.3);
                }
            } catch (error) {
                console.log('音频播放失败:', error);
                // 显示提示
                this.showWordFeedback('音频播放失败', 'error');
            }
        } else {
            // 降级处理：使用原生语音合成
            if ('speechSynthesis' in window) {
                const word = document.querySelector('.word-text')?.textContent;
                if (word) {
                    const utterance = new SpeechSynthesisUtterance(word);
                    utterance.lang = 'en-US';
                    utterance.rate = 0.8;
                    speechSynthesis.speak(utterance);
                }
            }
        }
    }

    // 播放测试音频
    async playTestAudio() {
        if (window.audioManager && this.testQuestions[this.currentQuestionIndex]) {
            try {
                const word = this.testQuestions[this.currentQuestionIndex].word.word;
                await window.audioManager.speakWord(word);
                // 播放音效反馈
                window.audioManager.playSound('click', 0.3);
            } catch (error) {
                console.log('测试音频播放失败:', error);
                // 降级处理
                if ('speechSynthesis' in window && this.testQuestions[this.currentQuestionIndex]) {
                    const word = this.testQuestions[this.currentQuestionIndex].word.word;
                    const utterance = new SpeechSynthesisUtterance(word);
                    utterance.lang = 'en-US';
                    utterance.rate = 0.8;
                    speechSynthesis.speak(utterance);
                }
            }
        }
    }

    // 播放中文释义
    async playChineseAudio(text) {
        if (window.audioManager) {
            try {
                await window.audioManager.speakChinese(text);
                window.audioManager.playSound('click', 0.2);
            } catch (error) {
                console.log('中文音频播放失败:', error);
            }
        }
    }

    // 播放例句
    async playExampleAudio(exampleText) {
        if (window.audioManager) {
            try {
                await window.audioManager.speakSentence(exampleText);
                window.audioManager.playSound('click', 0.2);
            } catch (error) {
                console.log('例句音频播放失败:', error);
            }
        }
    }

    // 更新设置
    updateSetting(element) {
        if (!window.userDataManager) return;

        const settingName = element.dataset.setting || element.name;
        let settingValue;

        if (element.type === 'checkbox') {
            settingValue = element.checked;
        } else {
            settingValue = element.value;
        }

        const updates = {};
        updates[settingName] = settingValue;

        window.userDataManager.updateSettings(updates);
    }

    // 显示消息
    showMessage(title, message, onConfirm = null) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-message').textContent = message;

        const modalFooter = document.querySelector('.modal-footer');
        if (onConfirm) {
            modalFooter.innerHTML = `
                <button class="btn btn-secondary" onclick="app.closeMessage()">取消</button>
                <button class="btn btn-primary" onclick="app.confirmMessage()">确定</button>
            `;
            this.pendingCallback = onConfirm;
        } else {
            modalFooter.innerHTML = `
                <button class="btn btn-primary" onclick="app.closeMessage()">确定</button>
            `;
            this.pendingCallback = null;
        }

        document.getElementById('message-modal').style.display = 'block';
    }

    // 关闭消息框
    closeMessage() {
        document.getElementById('message-modal').style.display = 'none';
        this.pendingCallback = null;
    }

    // 确认消息
    confirmMessage() {
        if (this.pendingCallback) {
            this.pendingCallback();
        }
        this.closeMessage();
    }

    // 显示通知
    showNotification(type, data) {
        // 播放相应音效
        if (window.audioManager) {
            switch(type) {
                case 'levelUp':
                    window.audioManager.playSound('levelup', 0.5);
                    break;
                case 'achievement':
                    window.audioManager.playSound('achievement', 0.6);
                    break;
                case 'wordStudy':
                    // 单词学习音效已在 showWordFeedback 中处理
                    break;
                case 'testResult':
                    // 测试结果音效根据成绩决定
                    if (data.accuracy >= 80) {
                        window.audioManager.playSound('achievement', 0.4);
                    }
                    break;
            }
        }

        // 根据类型显示不同的通知
        switch(type) {
            case 'levelUp':
                this.showMessage('🎉 升级了！', `恭喜你升级到等级 ${data.level}！继续加油！`);
                break;
            case 'achievement':
                this.showMessage('🏆 成就解锁！', `恭喜你解锁成就：${data.achievement.name}！获得 ${data.bonusPoints} 积分！`);
                break;
            case 'wordStudy':
                // 学习单词的反馈已在 markWordAsKnown/Unknown 中处理
                break;
            case 'testResult':
                // 测试结果已在 endTest 中处理
                break;
        }
    }
}

// 全局函数
function closeModal() {
    if (window.app && window.app.closeMessage) {
        window.app.closeMessage();
    } else {
        document.getElementById('message-modal').style.display = 'none';
    }
}

function playAudio() {
    if (window.app) {
        window.app.playWordAudio();
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new VocabularyApp();
});

// 页面加载完成后加载数据
window.addEventListener('load', () => {
    // 加载词汇数据
    if (typeof vocabularyDB !== 'undefined') {
        window.vocabularyDB = vocabularyDB;

        // 合并扩展词汇
        if (typeof mergeVocabulary === 'function') {
            mergeVocabulary();
        }
    }

    // 初始化用户数据管理器
    if (typeof UserDataManager !== 'undefined') {
        window.userDataManager = new UserDataManager();
    }

    // 初始化音频管理器
    if (typeof AudioManager !== 'undefined' && !window.audioManager) {
        window.audioManager = new AudioManager();
    }
});