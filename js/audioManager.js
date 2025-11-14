// 音频管理模块
class AudioManager {
    constructor() {
        this.audioContext = null;
        this.speechSynthesis = window.speechSynthesis;
        this.voices = [];
        this.selectedVoice = null;
        this.isInitialized = false;

        this.init();
    }

    // 初始化音频管理器
    init() {
        // 初始化Web Speech API
        if (this.speechSynthesis) {
            this.loadVoices();

            // 监听语音列表加载完成事件
            if (speechSynthesis.onvoiceschanged !== undefined) {
                speechSynthesis.onvoiceschanged = () => {
                    this.loadVoices();
                };
            }
        }

        // 初始化Web Audio API（用于音效）
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            if (window.AudioContext) {
                this.audioContext = new AudioContext();
            }
        } catch (error) {
            console.log('Web Audio API not supported:', error);
        }

        this.isInitialized = true;
    }

    // 加载可用的语音
    loadVoices() {
        this.voices = this.speechSynthesis.getVoices();

        // 优先选择美式英语语音
        this.selectedVoice = this.voices.find(voice =>
            voice.lang.includes('en-US')
        ) || this.voices.find(voice =>
            voice.lang.includes('en-')
        ) || this.voices[0];
    }

    // 播放单词发音
    speakWord(word, options = {}) {
        if (!this.speechSynthesis || !word) {
            console.log('Speech synthesis not available or no word provided');
            return Promise.resolve();
        }

        // 停止当前播放
        this.stopSpeaking();

        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(word);

            // 设置语音参数
            utterance.voice = this.selectedVoice;
            utterance.lang = options.lang || 'en-US';
            utterance.rate = options.rate || 0.8;
            utterance.pitch = options.pitch || 1.0;
            utterance.volume = options.volume || 1.0;

            // 事件监听
            utterance.onend = () => {
                resolve();
            };

            utterance.onerror = (event) => {
                console.error('Speech synthesis error:', event.error);
                reject(new Error(event.error));
            };

            utterance.onstart = () => {
                this.onSpeechStart();
            };

            // 开始播放
            this.speechSynthesis.speak(utterance);
        });
    }

    // 播放句子
    speakSentence(sentence, options = {}) {
        const sentenceOptions = {
            ...options,
            rate: options.rate || 0.9, // 句子语速稍快
            lang: options.lang || 'en-US'
        };

        return this.speakWord(sentence, sentenceOptions);
    }

    // 播放中文发音
    speakChinese(text, options = {}) {
        return this.speakWord(text, {
            ...options,
            lang: 'zh-CN',
            rate: options.rate || 0.9
        });
    }

    // 停止播放
    stopSpeaking() {
        if (this.speechSynthesis) {
            this.speechSynthesis.cancel();
        }
    }

    // 暂停播放
    pauseSpeaking() {
        if (this.speechSynthesis) {
            this.speechSynthesis.pause();
        }
    }

    // 恢复播放
    resumeSpeaking() {
        if (this.speechSynthesis) {
            this.speechSynthesis.resume();
        }
    }

    // 检查是否正在播放
    isSpeaking() {
        return this.speechSynthesis ? this.speechSynthesis.speaking : false;
    }

    // 播放开始时的回调
    onSpeechStart() {
        // 可以添加UI反馈，比如显示播放动画
        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.classList.add('playing');
        });
    }

    // 播放结束时的回调
    onSpeechEnd() {
        // 移除播放动画
        document.querySelectorAll('.audio-btn').forEach(btn => {
            btn.classList.remove('playing');
        });
    }

    // 播放音效
    playSound(soundType, volume = 0.5) {
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // 设置音量
        gainNode.gain.value = volume;

        // 根据音效类型设置音频参数
        switch(soundType) {
            case 'correct':
                oscillator.frequency.value = 800; // 高音表示正确
                oscillator.type = 'sine';
                break;
            case 'error':
                oscillator.frequency.value = 300; // 低音表示错误
                oscillator.type = 'sawtooth';
                break;
            case 'click':
                oscillator.frequency.value = 600;
                oscillator.type = 'square';
                break;
            case 'levelup':
                oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.2);
                oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.4);
                oscillator.type = 'sine';
                break;
            case 'achievement':
                // 播放一个简单的成就音效
                oscillator.frequency.setValueAtTime(523, this.audioContext.currentTime); // C5
                oscillator.frequency.setValueAtTime(659, this.audioContext.currentTime + 0.1); // E5
                oscillator.frequency.setValueAtTime(784, this.audioContext.currentTime + 0.2); // G5
                oscillator.type = 'sine';
                break;
            default:
                oscillator.frequency.value = 440; // 默认A4音符
                oscillator.type = 'sine';
        }

        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 0.5); // 播放0.5秒
    }

    // 播放背景音乐（如果需要）
    playBackgroundMusic(musicUrl, loop = true, volume = 0.3) {
        if (!this.audioContext) return;

        fetch(musicUrl)
            .then(response => response.arrayBuffer())
            .then(arrayBuffer => this.audioContext.decodeAudioData(arrayBuffer))
            .then(audioBuffer => {
                const source = this.audioContext.createBufferSource();
                const gainNode = this.audioContext.createGain();

                source.buffer = audioBuffer;
                source.loop = loop;

                source.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                gainNode.gain.value = volume;

                source.start();
            })
            .catch(error => {
                console.error('Error loading background music:', error);
            });
    }

    // 获取可用的语音列表
    getAvailableVoices() {
        return this.voices.map(voice => ({
            name: voice.name,
            lang: voice.lang,
            localService: voice.localService
        }));
    }

    // 设置语音
    setVoice(voiceIndex) {
        if (voiceIndex >= 0 && voiceIndex < this.voices.length) {
            this.selectedVoice = this.voices[voiceIndex];
            return true;
        }
        return false;
    }

    // 设置语音参数
    setSpeechSettings(settings) {
        this.speechSettings = {
            rate: 0.8,
            pitch: 1.0,
            volume: 1.0,
            ...settings
        };
    }

    // 批量播放单词（用于测试模式）
    async playWordList(words, delay = 1000) {
        for (const word of words) {
            await this.speakWord(word.word);
            await this.delay(delay);
        }
    }

    // 延迟函数
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // 创建音频可视化（如果需要）
    createAudioVisualizer() {
        if (!this.audioContext) return null;

        const analyser = this.audioContext.createAnalyser();
        analyser.fftSize = 256;

        return {
            analyser,
            getFrequencyData: () => {
                const bufferLength = analyser.frequencyBinCount;
                const dataArray = new Uint8Array(bufferLength);
                analyser.getByteFrequencyData(dataArray);
                return dataArray;
            }
        };
    }

    // 销毁音频管理器
    destroy() {
        this.stopSpeaking();

        if (this.audioContext) {
            this.audioContext.close();
            this.audioContext = null;
        }

        this.isInitialized = false;
    }
}

// 音频增强样式
const audioStyles = `
    .audio-btn.playing {
        animation: pulse 1s infinite;
        background: linear-gradient(45deg, #4caf50, #66bb6a);
        color: white;
    }

    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }

    .audio-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 10px 0;
    }

    .voice-selector {
        padding: 5px 10px;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 12px;
    }

    .speed-control {
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .speed-control input[type="range"] {
        width: 100px;
    }

    .audio-status {
        font-size: 12px;
        color: #666;
    }
`;

// 注入样式
function injectAudioStyles() {
    if (!document.getElementById('audio-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'audio-styles';
        styleSheet.textContent = audioStyles;
        document.head.appendChild(styleSheet);
    }
}

// 创建音频控制面板
function createAudioControls() {
    const controls = document.createElement('div');
    controls.className = 'audio-controls';
    controls.innerHTML = `
        <label>语音：</label>
        <select class="voice-selector" id="voice-selector">
            <option value="">加载中...</option>
        </select>

        <div class="speed-control">
            <label>语速：</label>
            <input type="range" id="speed-control" min="0.5" max="2" step="0.1" value="0.8">
            <span id="speed-value">0.8</span>
        </div>

        <span class="audio-status" id="audio-status">就绪</span>
    `;

    return controls;
}

// 初始化音频控制
function initAudioControls() {
    const voiceSelector = document.getElementById('voice-selector');
    const speedControl = document.getElementById('speed-control');
    const speedValue = document.getElementById('speed-value');
    const audioStatus = document.getElementById('audio-status');

    if (voiceSelector && window.audioManager) {
        // 更新语音列表
        setTimeout(() => {
            const voices = window.audioManager.getAvailableVoices();
            voiceSelector.innerHTML = voices.map((voice, index) =>
                `<option value="${index}">${voice.name} (${voice.lang})</option>`
            ).join('');

            // 设置默认语音
            if (window.audioManager.selectedVoice) {
                const defaultIndex = voices.findIndex(v =>
                    v.name === window.audioManager.selectedVoice.name
                );
                if (defaultIndex >= 0) {
                    voiceSelector.value = defaultIndex;
                }
            }
        }, 1000);

        // 语音选择事件
        voiceSelector.addEventListener('change', (e) => {
            window.audioManager.setVoice(parseInt(e.target.value));
        });
    }

    // 语速控制
    if (speedControl && speedValue && window.audioManager) {
        speedControl.addEventListener('input', (e) => {
            const speed = parseFloat(e.target.value);
            speedValue.textContent = speed;
            window.audioManager.setSpeechSettings({ rate: speed });
        });
    }

    // 更新状态
    if (audioStatus && window.audioManager) {
        setInterval(() => {
            if (window.audioManager.isSpeaking()) {
                audioStatus.textContent = '播放中...';
                audioStatus.style.color = '#4caf50';
            } else {
                audioStatus.textContent = '就绪';
                audioStatus.style.color = '#666';
            }
        }, 100);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    injectAudioStyles();

    // 创建全局音频管理器实例
    window.audioManager = new AudioManager();

    // 延迟初始化控制，确保语音已加载
    setTimeout(() => {
        initAudioControls();
    }, 1500);
});

// 导出音频管理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioManager;
} else {
    window.AudioManager = AudioManager;
}