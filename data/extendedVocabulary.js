// 扩展的高考英语词汇数据库
const extendedVocabularyDB = {
    // 初级词汇扩展
    easy: [
        // 基础动词
        {
            id: 11,
            word: "achieve",
            phonetic: "[əˈtʃiːv]",
            cnMeaning: "实现；达到；完成",
            enMeaning: "to successfully complete or obtain",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "You can achieve anything if you work hard.",
                    cn: "只要你努力工作，你就能实现任何事情。"
                },
                {
                    en: "She achieved her goal of becoming a doctor.",
                    cn: "她实现了成为医生的目标。"
                }
            ],
            memoryTips: "联想记忆：a + chieve(chief首领) → 成为首领 → 取得成就",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.8
        },
        {
            id: 12,
            word: "believe",
            phonetic: "[bɪˈliːv]",
            cnMeaning: "相信；认为",
            enMeaning: "to accept as true; to have faith in",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "I believe you can do it.",
                    cn: "我相信你能做到。"
                },
                {
                    en: "She believes in helping others.",
                    cn: "她坚信帮助他人。"
                }
            ],
            memoryTips: "词根记忆：be(使) + lieve(喜欢) → 使人喜欢 → 相信",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.3
        },
        {
            id: 13,
            word: "consider",
            phonetic: "[kənˈsɪdər]",
            cnMeaning: "考虑；认为",
            enMeaning: "to think carefully about something",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "Please consider my suggestion.",
                    cn: "请考虑我的建议。"
                },
                {
                    en: "We need to consider all options.",
                    cn: "我们需要考虑所有选项。"
                }
            ],
            memoryTips: "词根记忆：con(一起) + sider(星星) → 一起看星星 → 深思考虑",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.6
        },
        // 基础名词
        {
            id: 14,
            word: "knowledge",
            phonetic: "[ˈnɒlɪdʒ]",
            cnMeaning: "知识；学问；了解",
            enMeaning: "facts, information, and skills acquired through experience",
            category: "名词",
            level: "初级",
            examples: [
                {
                    en: "Knowledge is power.",
                    cn: "知识就是力量。"
                },
                {
                    en: "She has extensive knowledge of history.",
                    cn: "她有渊博的历史知识。"
                }
            ],
            memoryTips: "词根记忆：know(知道) + ledge → 知识",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.9
        },
        {
            id: 15,
            word: "environment",
            phonetic: "[ɪnˈvaɪrənmənt]",
            cnMeaning: "环境；周围",
            enMeaning: "the surroundings in which a person, animal, or plant lives",
            category: "名词",
            level: "初级",
            examples: [
                {
                    en: "We must protect our environment.",
                    cn: "我们必须保护我们的环境。"
                },
                {
                    en: "The school environment is very friendly.",
                    cn: "学校环境非常友好。"
                }
            ],
            memoryTips: "联想记忆：environ(周围) + ment(名词后缀) → 环境",
            audioUrl: "",
            difficulty: 2,
            frequency: 9.1
        },
        {
            id: 16,
            word: "education",
            phonetic: "[ˌedʒuˈkeɪʃn]",
            cnMeaning: "教育；培养",
            enMeaning: "the process of teaching and learning",
            category: "名词",
            level: "初级",
            examples: [
                {
                    en: "Education is very important for success.",
                    cn: "教育对成功非常重要。"
                },
                {
                    en: "She received a good education.",
                    cn: "她接受了良好的教育。"
                }
            ],
            memoryTips: "词根记忆：educate(教育) + ion(名词后缀) → 教育",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.4
        },
        // 基础形容词
        {
            id: 17,
            word: "important",
            phonetic: "[ɪmˈpɔːtnt]",
            cnMeaning: "重要的；重大的",
            enMeaning: "of great significance or value",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "This is an important decision.",
                    cn: "这是一个重要的决定。"
                },
                {
                    en: "Family is very important to me.",
                    cn: "家庭对我来说非常重要。"
                }
            ],
            memoryTips: "词根记忆：im(进入) + port(运送) + ant → 运送进来的 → 重要的",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.6
        },
        {
            id: 18,
            word: "different",
            phonetic: "[ˈdɪfrənt]",
            cnMeaning: "不同的；各种各样的",
            enMeaning: "not the same as another or each other",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "We have different opinions on this topic.",
                    cn: "我们对这个话题有不同的看法。"
                },
                {
                    en: "She likes different kinds of music.",
                    cn: "她喜欢不同类型的音乐。"
                }
            ],
            memoryTips: "词根记忆：dif(分开) + fer(带来) + ent → 分开带来的 → 不同的",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.5
        },
        {
            id: 19,
            word: "successful",
            phonetic: "[səkˈsesfl]",
            cnMeaning: "成功的；有成就的",
            enMeaning: "accomplishing a desired aim or result",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "She is a successful businesswoman.",
                    cn: "她是一位成功的女商人。"
                },
                {
                    en: "We had a successful meeting.",
                    cn: "我们有了一次成功的会议。"
                }
            ],
            memoryTips: "词根记忆：success(成功) + ful(形容词后缀) → 成功的",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.7
        },
        {
            id: 20,
            word: "necessary",
            phonetic: "[ˈnesəseri]",
            cnMeaning: "必要的；必需的",
            enMeaning: "required to be done, achieved, or present",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "It is necessary to study hard for exams.",
                    cn: "为了考试努力学习是必要的。"
                },
                {
                    en: "Water is necessary for life.",
                    cn: "水对生命是必需的。"
                }
            ],
            memoryTips: "词根记忆：ne(不能) + cess(走) + ary → 不能走的 → 必需的",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.4
        }
    ],

    // 中级词汇扩展
    medium: [
        {
            id: 106,
            word: "adapt",
            phonetic: "[əˈdæpt]",
            cnMeaning: "适应；改编",
            enMeaning: "to adjust to new conditions",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "Animals adapt to their environment.",
                    cn: "动物适应它们的环境。"
                },
                {
                    en: "You need to adapt to the new school life.",
                    cn: "你需要适应新的学校生活。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + apt(适合) → 使其适合 → 适应",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.3
        },
        {
            id: 107,
            word: "analyze",
            phonetic: "[ˈænəlaɪz]",
            cnMeaning: "分析；分解",
            enMeaning: "to examine something in detail",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "We need to analyze the data carefully.",
                    cn: "我们需要仔细分析数据。"
                },
                {
                    en: "Scientists analyze the experiment results.",
                    cn: "科学家分析实验结果。"
                }
            ],
            memoryTips: "词根记忆：ana(分开) + lyze(松开) → 分开松解 → 分析",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.8
        },
        {
            id: 108,
            word: "appreciate",
            phonetic: "[əˈpriːʃieɪt]",
            cnMeaning: "欣赏；感激；升值",
            enMeaning: "to recognize the full worth of something; to be grateful",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "I appreciate your help very much.",
                    cn: "我非常感激你的帮助。"
                },
                {
                    en: "We should appreciate beautiful music.",
                    cn: "我们应该欣赏优美的音乐。"
                }
            ],
            memoryTips: "词根记忆：ap(向) + preci(价值) + ate → 向着价值 → 欣赏",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.0
        },
        {
            id: 109,
            word: "approach",
            phonetic: "[əˈproʊtʃ]",
            cnMeaning: "接近；方法；途径",
            enMeaning: "to come near or nearer to; a way of dealing with something",
            category: "动词/名词",
            level: "中级",
            examples: [
                {
                    en: "We need to find a new approach to solve this problem.",
                    cn: "我们需要找到解决这个问题的新方法。"
                },
                {
                    en: "Winter is approaching.",
                    cn: "冬天正在临近。"
                }
            ],
            memoryTips: "词根记忆：ap(向) + proach(靠近) → 向着靠近 → 接近",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.1
        },
        {
            id: 110,
            word: "benefit",
            phonetic: "[ˈbenɪfɪt]",
            cnMeaning: "利益；好处；有益于",
            enMeaning: "an advantage or profit; to be helpful",
            category: "名词/动词",
            level: "中级",
            examples: [
                {
                    en: "Exercise has many health benefits.",
                    cn: "锻炼对健康有很多好处。"
                },
                {
                    en: "This project will benefit the community.",
                    cn: "这个项目将惠及社区。"
                }
            ],
            memoryTips: "词根记忆：bene(好) + fit(做) → 做得好的 → 好处",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.5
        },
        {
            id: 111,
            word: "challenge",
            phonetic: "[ˈtʃælɪndʒ]",
            cnMeaning: "挑战；质疑",
            enMeaning: "a task or situation that tests someone's abilities",
            category: "名词/动词",
            level: "中级",
            examples: [
                {
                    en: "Learning a new language is a big challenge.",
                    cn: "学习一门新语言是一个很大的挑战。"
                },
                {
                    en: "She challenged the traditional views.",
                    cn: "她挑战了传统观点。"
                }
            ],
            memoryTips: "联想记忆：challenge → callenge(呼唤) → 呼唤我们去迎接挑战",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.2
        },
        {
            id: 112,
            word: "concentrate",
            phonetic: "[ˈkɑːnsntreɪt]",
            cnMeaning: "集中；专注；浓缩",
            enMeaning: "to focus all attention on something",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "Please concentrate on your studies.",
                    cn: "请专注于你的学习。"
                },
                {
                    en: "It's hard to concentrate in a noisy environment.",
                    cn: "在嘈杂的环境中很难集中注意力。"
                }
            ],
            memoryTips: "词根记忆：con(一起) + centr(中心) + ate → 到中心去 → 集中",
            audioUrl: "",
            difficulty: 3,
            frequency: 7.9
        },
        {
            id: 113,
            word: "consequence",
            phonetic: "[ˈkɑːnsəkwens]",
            cnMeaning: "结果；后果；重要性",
            enMeaning: "a result or effect of an action",
            category: "名词",
            level: "中级",
            examples: [
                {
                    en: "You must face the consequences of your actions.",
                    cn: "你必须面对自己行为的后果。"
                },
                {
                    en: "The environmental consequences are serious.",
                    cn: "环境后果很严重。"
                }
            ],
            memoryTips: "词根记忆：con(一起) + sequ(跟随) + ence → 跟随而来的 → 结果",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.6
        },
        {
            id: 114,
            word: "determine",
            phonetic: "[dɪˈtɜːrmɪn]",
            cnMeaning: "决定；确定；测定",
            enMeaning: "to decide or settle definitively",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "We need to determine the best solution.",
                    cn: "我们需要确定最佳解决方案。"
                },
                {
                    en: "Hard work determines success.",
                    cn: "努力决定成功。"
                }
            ],
            memoryTips: "词根记忆：de(完全) + term(边界) + ine → 完全定边界 → 确定",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.3
        },
        {
            id: 115,
            word: "efficient",
            phonetic: "[ɪˈfɪʃnt]",
            cnMeaning: "高效的；有效率的",
            enMeaning: "working well without wasting time or resources",
            category: "形容词",
            level: "中级",
            examples: [
                {
                    en: "We need an efficient system to manage data.",
                    cn: "我们需要一个高效的系统来管理数据。"
                },
                {
                    en: "She is an efficient worker.",
                    cn: "她是一个工作效率高的人。"
                }
            ],
            memoryTips: "词根记忆：ef(出) + fic(做) + ient → 能做出成果的 → 高效的",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.7
        }
    ],

    // 高级词汇扩展
    hard: [
        {
            id: 206,
            word: "ambiguous",
            phonetic: "[æmˈbɪɡjuəs]",
            cnMeaning: "模糊的；含糊不清的",
            enMeaning: "open to more than one interpretation",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "The instructions were ambiguous and confusing.",
                    cn: "说明含糊不清，令人困惑。"
                },
                {
                    en: "His ambiguous response left us uncertain.",
                    cn: "他含糊的回应让我们不确定。"
                }
            ],
            memoryTips: "词根记忆：amb(周围) + igu(驱动) + ous → 向周围驱动 → 模糊的",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.3
        },
        {
            id: 207,
            word: "comprehensive",
            phonetic: "[ˌkɑːmprɪˈhensɪv]",
            cnMeaning: "全面的；综合的",
            enMeaning: "complete and including everything",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "We need a comprehensive review of the policy.",
                    cn: "我们需要对政策进行全面审查。"
                },
                {
                    en: "This book provides a comprehensive guide.",
                    cn: "这本书提供了全面的指导。"
                }
            ],
            memoryTips: "词根记忆：com(全部) + prehend(抓住) + sive → 全部抓住 → 全面的",
            audioUrl: "",
            difficulty: 5,
            frequency: 7.0
        },
        {
            id: 208,
            word: "contemporary",
            phonetic: "[kənˈtempəreri]",
            cnMeaning: "当代的；同时代的",
            enMeaning: "existing or occurring at the present time",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "Contemporary art often challenges traditional boundaries.",
                    cn: "当代艺术经常挑战传统界限。"
                },
                {
                    en: "She is a contemporary of Shakespeare.",
                    cn: "她是与莎士比亚同时代的人。"
                }
            ],
            memoryTips: "词根记忆：con(共同) + tempor(时间) + ary → 同时间的 → 当代的",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.7
        },
        {
            id: 209,
            word: "deteriorate",
            phonetic: "[dɪˈtɪriəreɪt]",
            cnMeaning: "恶化；变坏；退化",
            enMeaning: "to become progressively worse",
            category: "动词",
            level: "高级",
            examples: [
                {
                    en: "The patient's condition began to deteriorate.",
                    cn: "病人的状况开始恶化。"
                },
                {
                    en: "The weather deteriorated rapidly.",
                    cn: "天气迅速恶化。"
                }
            ],
            memoryTips: "词根记忆：deteriorate(拉丁语：变坏) → 恶化",
            audioUrl: "",
            difficulty: 6,
            frequency: 6.1
        },
        {
            id: 210,
            word: "elaborate",
            phonetic: "[ɪˈlæbəreɪt]",
            cnMeaning: "精心制作的；详细阐述",
            enMeaning: "involving many carefully arranged parts; detailed",
            category: "形容词/动词",
            level: "高级",
            examples: [
                {
                    en: "She gave an elaborate explanation of the theory.",
                    cn: "她对该理论给出了详细的解释。"
                },
                {
                    en: "The wedding had elaborate decorations.",
                    cn: "婚礼有精心制作的装饰。"
                }
            ],
            memoryTips: "词根记忆：e(出) + labor(劳动) + ate → 辛苦劳动做出来的 → 精心制作的",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.8
        },
        {
            id: 211,
            word: "fundamental",
            phonetic: "[ˌfʌndəˈmentl]",
            cnMeaning: "基本的；根本的；基础的",
            enMeaning: "forming the base, from which everything else develops",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "Trust is fundamental to any relationship.",
                    cn: "信任是任何关系的基础。"
                },
                {
                    en: "We need to understand the fundamental principles.",
                    cn: "我们需要了解基本原理。"
                }
            ],
            memoryTips: "词根记忆：fundament(基础) + al → 基础的",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.4
        },
        {
            id: 212,
            word: "inevitable",
            phonetic: "[ɪnˈevɪtəbl]",
            cnMeaning: "不可避免的；必然发生的",
            enMeaning: "unavoidable; certain to happen",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "Change is inevitable in life.",
                    cn: "变化在生活中是不可避免的。"
                },
                {
                    en: "The consequences were inevitable.",
                    cn: "后果是不可避免的。"
                }
            ],
            memoryTips: "词根记忆：in(不) + evit(避免) + able → 不能避免的 → 不可避免的",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.9
        },
        {
            id: 213,
            word: "perspective",
            phonetic: "[pərˈspektɪv]",
            cnMeaning: "观点；视角；透视图",
            enMeaning: "a particular attitude toward or way of regarding something",
            category: "名词",
            level: "高级",
            examples: [
                {
                    en: "Try to see the issue from a different perspective.",
                    cn: "试着从不同的角度看待这个问题。"
                },
                {
                    en: "His experience gave him a unique perspective.",
                    cn: "他的经历给了他独特的视角。"
                }
            ],
            memoryTips: "词根记忆：per(通过) + spect(看) + ive → 透过看 → 视角",
            audioUrl: "",
            difficulty: 5,
            frequency: 7.1
        },
        {
            id: 214,
            word: "sophisticated",
            phonetic: "[səˈfɪstɪkeɪtɪd]",
            cnMeaning: "复杂的；精密的；老练的",
            enMeaning: "having great knowledge or experience; complex and advanced",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "Modern technology is increasingly sophisticated.",
                    cn: "现代技术越来越复杂精密。"
                },
                {
                    en: "She has sophisticated taste in art.",
                    cn: "她在艺术方面有老练的品味。"
                }
            ],
            memoryTips: "词根记忆：sophist(智者) + icated → 智者的 → 老练的",
            audioUrl: "",
            difficulty: 6,
            frequency: 6.5
        },
        {
            id: 215,
            word: "substantial",
            phonetic: "[səbˈstænʃl]",
            cnMeaning: "大量的；实质的；重要的",
            enMeaning: "of considerable importance, size, or worth",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "We made substantial progress on the project.",
                    cn: "我们在项目上取得了实质性进展。"
                },
                {
                    en: "There is substantial evidence to support the theory.",
                    cn: "有大量证据支持这个理论。"
                }
            ],
            memoryTips: "词根记忆：sub(在...下) + stant(站立) + ial → 站在下面的 → 实质的",
            audioUrl: "",
            difficulty: 5,
            frequency: 7.2
        }
    ]
};

// 将扩展词汇合并到原有数据库中
function mergeVocabulary() {
    if (typeof vocabularyDB !== 'undefined') {
        // 合并词汇数据
        Object.keys(extendedVocabularyDB).forEach(level => {
            if (vocabularyDB[level]) {
                vocabularyDB[level] = [...vocabularyDB[level], ...extendedVocabularyDB[level]];
            } else {
                vocabularyDB[level] = extendedVocabularyDB[level];
            }
        });
    }
}

// 导出扩展词汇数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { extendedVocabularyDB, mergeVocabulary };
} else {
    window.extendedVocabularyDB = extendedVocabularyDB;
    window.mergeVocabulary = mergeVocabulary;
}