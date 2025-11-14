// 高考英语词汇数据库
const vocabularyDB = {
    // 初级词汇 (高考基础词汇)
    easy: [
        {
            id: 1,
            word: "abandon",
            phonetic: "[əˈbændən]",
            cnMeaning: "放弃；抛弃",
            enMeaning: "to give up completely; to leave behind",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "They had to abandon their car in the snow.",
                    cn: "他们不得不把车弃在雪地里。"
                },
                {
                    en: "Never abandon hope; miracles do happen.",
                    cn: "永远不要放弃希望，奇迹确实会发生。"
                }
            ],
            memoryTips: "词根记忆：a(不) + bandon(命令) → 不再命令 → 放弃",
            audioUrl: "",
            difficulty: 1,
            frequency: 8.5
        },
        {
            id: 2,
            word: "ability",
            phonetic: "[əˈbɪləti]",
            cnMeaning: "能力；才能",
            enMeaning: "the capacity to do something",
            category: "名词",
            level: "初级",
            examples: [
                {
                    en: "She has the ability to solve complex problems.",
                    cn: "她有解决复杂问题的能力。"
                },
                {
                    en: "His ability in mathematics is outstanding.",
                    cn: "他的数学能力很出色。"
                }
            ],
            memoryTips: "词根记忆：able(能够) + ity(名词后缀) → 能力",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.2
        },
        {
            id: 3,
            word: "absent",
            phonetic: "[ˈæbsənt]",
            cnMeaning: "缺席的；不在的",
            enMeaning: "not present in a place",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "Why were you absent from school yesterday?",
                    cn: "你昨天为什么缺课？"
                },
                {
                    en: "An absent look appeared on his face.",
                    cn: "他脸上露出心不在焉的神情。"
                }
            ],
            memoryTips: "词根记忆：ab(离开) + sent(存在) → 不存在的 → 缺席的",
            audioUrl: "",
            difficulty: 1,
            frequency: 7.8
        },
        {
            id: 4,
            word: "absolute",
            phonetic: "[ˈæbsəluːt]",
            cnMeaning: "绝对的；完全的",
            enMeaning: "complete; total",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "I have absolute confidence in you.",
                    cn: "我对你有绝对的信心。"
                },
                {
                    en: "The silence in the room was absolute.",
                    cn: "房间里的寂静是绝对的。"
                }
            ],
            memoryTips: "词根记忆：ab(离开) + solute(溶解) → 完全脱离 → 绝对的",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.1
        },
        {
            id: 5,
            word: "absorb",
            phonetic: "[əbˈzɔːb]",
            cnMeaning: "吸收；吸引",
            enMeaning: "to take in; to soak up",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "Plants absorb water through their roots.",
                    cn: "植物通过根部吸收水分。"
                },
                {
                    en: "The book completely absorbed my attention.",
                    cn: "这本书完全吸引了我的注意力。"
                }
            ],
            memoryTips: "词根记忆：ab(向) + sorb(吸收) → 向内吸收",
            audioUrl: "",
            difficulty: 2,
            frequency: 7.9
        },
        {
            id: 6,
            word: "abstract",
            phonetic: "[ˈæbstrækt]",
            cnMeaning: "抽象的；理论上的",
            enMeaning: "existing in thought rather than as a concrete reality",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "Love is an abstract concept.",
                    cn: "爱是一个抽象的概念。"
                },
                {
                    en: "She enjoys abstract art.",
                    cn: "她喜欢抽象艺术。"
                }
            ],
            memoryTips: "词根记忆：abs(离开) + tract(拉) → 从具体中拉出 → 抽象的",
            audioUrl: "",
            difficulty: 3,
            frequency: 7.2
        },
        {
            id: 7,
            word: "academic",
            phonetic: "[ˌækəˈdemɪk]",
            cnMeaning: "学术的；学院的",
            enMeaning: "relating to education and scholarship",
            category: "形容词",
            level: "初级",
            examples: [
                {
                    en: "She has excellent academic performance.",
                    cn: "她的学习成绩很优秀。"
                },
                {
                    en: "The academic year begins in September.",
                    cn: "学年从九月份开始。"
                }
            ],
            memoryTips: "联想记忆：academy(学院) + ic(形容词后缀) → 学术的",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.3
        },
        {
            id: 8,
            word: "accept",
            phonetic: "[əkˈsept]",
            cnMeaning: "接受；同意",
            enMeaning: "to receive willingly; to agree to",
            category: "动词",
            level: "初级",
            examples: [
                {
                    en: "I accept your apology.",
                    cn: "我接受你的道歉。"
                },
                {
                    en: "She accepted the job offer immediately.",
                    cn: "她立即接受了工作机会。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + cept(拿) → 向着拿过来 → 接受",
            audioUrl: "",
            difficulty: 1,
            frequency: 9.5
        },
        {
            id: 9,
            word: "access",
            phonetic: "[ˈækses]",
            cnMeaning: "进入；使用权",
            enMeaning: "the means of approaching or entering a place",
            category: "名词/动词",
            level: "初级",
            examples: [
                {
                    en: "Students have access to the library.",
                    cn: "学生可以使用图书馆。"
                },
                {
                    en: "I can't access my email account.",
                    cn: "我无法登录我的邮箱账户。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + cess(走) → 走向 → 进入",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.7
        },
        {
            id: 10,
            word: "accident",
            phonetic: "[ˈæksɪdənt]",
            cnMeaning: "事故；意外",
            enMeaning: "an unfortunate incident that happens unexpectedly",
            category: "名词",
            level: "初级",
            examples: [
                {
                    en: "There was a car accident on the highway.",
                    cn: "高速公路上发生了一起车祸。"
                },
                {
                    en: "I met my best friend by accident.",
                    cn: "我偶然遇到了我最好的朋友。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + cid(落下) + ent → 意外落下 → 事故",
            audioUrl: "",
            difficulty: 1,
            frequency: 8.9
        }
    ],

    // 中级词汇
    medium: [
        {
            id: 101,
            word: "accomplish",
            phonetic: "[əˈkʌmplɪʃ]",
            cnMeaning: "完成；实现",
            enMeaning: "to achieve or complete successfully",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "We accomplished all our goals.",
                    cn: "我们完成了所有的目标。"
                },
                {
                    en: "She accomplished her dream of becoming a doctor.",
                    cn: "她实现了成为医生的梦想。"
                }
            ],
            memoryTips: "联想记忆：ac(向) + com(一起) + plish(完成) → 一起完成",
            audioUrl: "",
            difficulty: 3,
            frequency: 7.5
        },
        {
            id: 102,
            word: "accumulate",
            phonetic: "[əˈkjuːmjəleɪt]",
            cnMeaning: "积累；聚集",
            enMeaning: "to gather or acquire over time",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "Dust accumulates quickly in this room.",
                    cn: "灰尘在这个房间里积聚得很快。"
                },
                {
                    en: "He accumulated great wealth through hard work.",
                    cn: "他通过努力工作积累了大量财富。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + cumulate(堆积) → 向着堆积 → 积累",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.1
        },
        {
            id: 103,
            word: "accurate",
            phonetic: "[ˈækjərət]",
            cnMeaning: "准确的；精确的",
            enMeaning: "correct in all details; exact",
            category: "形容词",
            level: "中级",
            examples: [
                {
                    en: "Please give me an accurate report.",
                    cn: "请给我一份准确的报告。"
                },
                {
                    en: "Her predictions about the weather were very accurate.",
                    cn: "她对天气的预测非常准确。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + cur(关心) + ate → 关心细节 → 准确的",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.2
        },
        {
            id: 104,
            word: "achieve",
            phonetic: "[əˈtʃiːv]",
            cnMeaning: "实现；达到",
            enMeaning: "to successfully bring about or reach",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "Work hard and you will achieve your goals.",
                    cn: "努力学习，你就会实现你的目标。"
                },
                {
                    en: "She achieved great success in her career.",
                    cn: "她在事业上取得了巨大的成功。"
                }
            ],
            memoryTips: "联想记忆：a + chieve(chief首领) → 成为首领 → 取得成功",
            audioUrl: "",
            difficulty: 2,
            frequency: 8.8
        },
        {
            id: 105,
            word: "acquire",
            phonetic: "[əˈkwaɪər]",
            cnMeaning: "获得；学到",
            enMeaning: "to gain or obtain by skill or experience",
            category: "动词",
            level: "中级",
            examples: [
                {
                    en: "She acquired knowledge through reading.",
                    cn: "她通过阅读获得了知识。"
                },
                {
                    en: "The company acquired a smaller business.",
                    cn: "这家公司收购了一家较小的企业。"
                }
            ],
            memoryTips: "词根记忆：ac(向) + quire(寻求) → 向着寻求 → 获得",
            audioUrl: "",
            difficulty: 4,
            frequency: 7.6
        }
    ],

    // 高级词汇
    hard: [
        {
            id: 201,
            word: "adequate",
            phonetic: "[ˈædɪkwət]",
            cnMeaning: "充足的；适当的",
            enMeaning: "sufficient for a particular purpose",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "We need adequate funding for this project.",
                    cn: "我们需要为这个项目提供充足的资金。"
                },
                {
                    en: "His salary is adequate to support his family.",
                    cn: "他的工资足以养家糊口。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + equ(相等) + ate → 与需求相等的 → 充足的",
            audioUrl: "",
            difficulty: 4,
            frequency: 6.8
        },
        {
            id: 202,
            word: "adjacent",
            phonetic: "[əˈdʒeɪsnt]",
            cnMeaning: "邻近的；毗连的",
            enMeaning: "next to or adjoining something else",
            category: "形容词",
            level: "高级",
            examples: [
                {
                    en: "My office is adjacent to the conference room.",
                    cn: "我的办公室紧挨着会议室。"
                },
                {
                    en: "The adjacent buildings were damaged in the fire.",
                    cn: "邻近的建筑在大火中受损了。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + jac(躺) + ent → 躺在一起的 → 邻近的",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.2
        },
        {
            id: 203,
            word: "adjust",
            phonetic: "[əˈdʒʌst]",
            cnMeaning: "调整；适应",
            enMeaning: "to alter or move slightly",
            category: "动词",
            level: "高级",
            examples: [
                {
                    en: "You need to adjust your schedule.",
                    cn: "你需要调整你的日程安排。"
                },
                {
                    en: "It took time to adjust to the new environment.",
                    cn: "适应新环境需要时间。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + just(正确) → 使其正确 → 调整",
            audioUrl: "",
            difficulty: 3,
            frequency: 8.0
        },
        {
            id: 204,
            word: "administer",
            phonetic: "[ədˈmɪnɪstər]",
            cnMeaning: "管理；执行",
            enMeaning: "to manage or be responsible for",
            category: "动词",
            level: "高级",
            examples: [
                {
                    en: "The doctor will administer the medicine.",
                    cn: "医生会给予药物。"
                },
                {
                    en: "She administers the company's finances.",
                    cn: "她管理公司的财务。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + minister(部长) → 像部长一样管理 → 管理",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.5
        },
        {
            id: 205,
            word: "advocate",
            phonetic: "[ˈædvəkeɪt]",
            cnMeaning: "提倡；支持",
            enMeaning: "to publicly recommend or support",
            category: "动词",
            level: "高级",
            examples: [
                {
                    en: "I advocate environmental protection.",
                    cn: "我提倡环境保护。"
                },
                {
                    en: "She advocates for women's rights.",
                    cn: "她支持妇女权利。"
                }
            ],
            memoryTips: "词根记忆：ad(向) + voc(声音) + ate → 向着某事发声 → 提倡",
            audioUrl: "",
            difficulty: 5,
            frequency: 6.9
        }
    ]
};

// 词汇分类
const categories = {
    "动词": { icon: "🎯", color: "#ff6b6b" },
    "名词": { icon: "📚", color: "#4ecdc4" },
    "形容词": { icon: "🎨", color: "#45b7d1" },
    "副词": { icon: "⚡", color: "#96ceb4" },
    "介词": { icon: "🔗", color: "#ffeaa7" },
    "连词": { icon: "🔌", color: "#dfe6e9" },
    "代词": { icon: "👤", color: "#a29bfe" },
    "数词": { icon: "🔢", color: "#fd79a8" }
};

// 学习主题分类
const themes = {
    "日常用语": { icon: "💬", color: "#74b9ff" },
    "学校教育": { icon: "🎓", color: "#a29bfe" },
    "科技": { icon: "💻", color: "#00b894" },
    "环保": { icon: "🌿", color: "#55efc4" },
    "社会": { icon: "👥", color: "#ff7675" },
    "经济": { icon: "💰", color: "#fdcb6e" },
    "文化": { icon: "🎭", color: "#6c5ce7" },
    "健康": { icon: "🏥", color: "#00b894" },
    "体育": { icon: "⚽", color: "#e17055" },
    "旅游": { icon: "✈️", color: "#0984e3" }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { vocabularyDB, categories, themes };
}