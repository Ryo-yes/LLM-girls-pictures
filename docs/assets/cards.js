const CARDS = [
  {
    "id": "S01",
    "title": "笑声先到了",
    "characters": [
      "ChatGPT"
    ],
    "model": "GPT-4o",
    "dialogue": [
      {
        "speaker": "ChatGPT",
        "line": "说好逗我笑的，怎么你先笑啦？"
      }
    ],
    "story": "海边凉棚里，纸杯电话那头传来一声没忍住的笑。笑话才讲到一半，她捂嘴的手已经慢了半拍。",
    "fact": "OpenAI 发布 GPT-4o 时公布，它对音频输入的平均响应时间为 320 毫秒，接近人类对话的反应速度。",
    "source": "https://openai.com/index/hello-gpt-4o/",
    "sourceTitle": "OpenAI《Hello GPT-4o》",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S02",
    "title": "星星藏在这一格",
    "characters": [
      "Gemini"
    ],
    "model": "Gemini 1.5 Pro",
    "dialogue": [
      {
        "speaker": "Gemini",
        "line": "抓到啦，黑白片里哪来的彩色星星？"
      }
    ],
    "story": "散场时，Gemini 发现腰链上少了一枚星坠。翻遍整卷黑白默片，她终于在一格长椅旁找到了那点彩色的光。",
    "fact": "Google 在发布演示中让 Gemini 1.5 Pro 分析一部 44 分钟的巴斯特·基顿默片，它能推理出片中容易被忽略的细节。",
    "source": "https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/",
    "sourceTitle": "Google《Our next-generation model: Gemini 1.5》",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S03",
    "title": "这颗流星往上飞",
    "characters": [
      "Grok"
    ],
    "model": "Grok 4",
    "dialogue": [
      {
        "speaker": "Grok",
        "line": "愿望先存着，这颗是刚发射的！"
      }
    ],
    "story": "海角观星台收到一条流星目击消息。Grok 把镜筒往上一抬，笑了。海湾对岸的星舰刚好离开发射塔。",
    "fact": "Grok 4 原生支持工具调用和实时搜索，能自行选择查询词，查找网页和 X 上的信息。",
    "source": "https://x.ai/news/grok-4",
    "sourceTitle": "xAI《Grok 4》",
    "series": "单人图鉴",
    "status": "solo",
    "visualReference": {
      "title": "星舰结构参考采用 Steve Jurvetson 的《Liftoff of SpaceX IFT-5》，CC BY 2.0。参考照片仅用于绘制外形，画面为即梦重新绘制的插画。",
      "url": "https://commons.wikimedia.org/wiki/File:Liftoff_of_SpaceX_IFT-5_%2854064037095%29.jpg",
      "license": "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  {
    "id": "S04",
    "title": "花落之前",
    "characters": [
      "通义千问"
    ],
    "model": "Qwen3-235B-A22B",
    "dialogue": [
      {
        "speaker": "通义千问",
        "line": "这一步想了半天，接住它倒只用了一瞬。"
      }
    ],
    "story": "一局棋下了整整一壶茶。黑子刚落，海棠也被风吹下枝头。她翻转手腕，让花稳稳停在扇面上。",
    "fact": "初版 Qwen3-235B-A22B 可以在同一场对话中切换思考和非思考模式，分别处理需要推敲和能迅速回答的问题。",
    "source": "https://qwenlm.github.io/blog/qwen3/",
    "sourceTitle": "千问团队《Qwen3: Think Deeper, Act Faster》",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S05",
    "title": "燕子归时",
    "characters": [
      "文心一言"
    ],
    "model": "ERNIE-4.5-VL-424B-A47B",
    "dialogue": [
      {
        "speaker": "文心一言",
        "line": "原来那句「归来」，画在了页脚。"
      }
    ],
    "story": "残卷缺了写归期的末句。她翻到最后一页，一只墨燕从纸上振翅飞了起来。",
    "fact": "文心 4.5 开源系列中的 ERNIE-4.5-VL-424B-A47B 经过文本和视觉联合训练，可结合图像和文字进行推理。",
    "source": "https://ernie.baidu.com/blog/zh/posts/ernie4.5/",
    "sourceTitle": "百度文心《ERNIE 4.5 模型系列正式开源》",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S06",
    "title": "围巾借你一半",
    "characters": [
      "腾讯混元"
    ],
    "model": "Hunyuan3D 2.0",
    "dialogue": [
      {
        "speaker": "腾讯混元",
        "line": "嘘，等它干了，咱俩就是同款。"
      }
    ],
    "story": "拿不准用哪种红，混元就把自己的围巾拉到台灯下比了比。等她收起画笔，小企鹅也有了一条同款围巾。",
    "fact": "Hunyuan3D 2.0 把三维资产生成分为两步，先生成无纹理的网格模型，再为网格生成纹理贴图。",
    "source": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
    "sourceTitle": "腾讯混元 Hunyuan3D 2.0 官方项目",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S07",
    "title": "烟花响过第三声",
    "characters": [
      "豆包"
    ],
    "model": "Seeduplex",
    "dialogue": [
      {
        "speaker": "豆包",
        "line": "刚才那句「其实」后面，我还在听呢。"
      }
    ],
    "story": "烟花一朵接一朵炸开，电话那头的人只说了两个字就停住了。她数完第三声，把要说的话留在了嘴边。",
    "fact": "豆包上线的 Seeduplex 支持边听边说，能过滤无关背景声，并判断说话的人是在犹豫停顿，还是已经说完。",
    "source": "https://seed.bytedance.com/zh/blog/introducing-seed-full-duplex-speech-llm-attentive-listening-robust-interference-suppression-enabling-more-natural-interaction",
    "sourceTitle": "字节跳动 Seed《Seed 全双工语音大模型发布》",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S08",
    "title": "第一百个声部",
    "characters": [
      "Kimi"
    ],
    "model": "Kimi K2.5",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "别急，最后那个声部，刚好赶上。"
      }
    ],
    "story": "空荡荡的音乐厅里，指挥棒悬在半空。最后一只机械燕子衔着音符，终于赶在第一拍前飞了进来。",
    "fact": "Kimi K2.5 发布时展示了 Agent Swarm。面对复杂任务，它能自行拆分工作，调度最多 100 个子智能体并行完成。",
    "source": "https://www.kimi.com/en/blog/kimi-k2-5",
    "sourceTitle": "Kimi K2.5 技术博客",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S09",
    "title": "把晚安说慢一点",
    "characters": [
      "GLM"
    ],
    "model": "GLM-4-Voice",
    "dialogue": [
      {
        "speaker": "GLM",
        "line": "晚——安。好啦，这回连铃铛也睡着了。"
      }
    ],
    "story": "一封听众来信，想让最后一句晚安再慢一点。她轻轻握住耳边的铃铛，免得把人吵醒。",
    "fact": "GLM-4-Voice 能直接理解和生成中英文语音，还可以按要求改变说话的情绪、语调、语速和方言。",
    "source": "https://github.com/zai-org/GLM-4-Voice",
    "sourceTitle": "智谱 GLM-4-Voice 官方项目",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S10",
    "title": "等等，再画一条线",
    "characters": [
      "DeepSeek"
    ],
    "model": "DeepSeek-R1-Zero",
    "dialogue": [
      {
        "speaker": "DeepSeek",
        "line": "等等。要是从这边连过去呢？"
      }
    ],
    "story": "放学铃响过，海边教室已空。走到门口的她忽然折回来，捡起粉笔，给圆里的图形添了一条辅助线。",
    "fact": "研究团队在 R1-Zero 训练中间版本的一则解题样例里，记录了模型停下来重看原思路、换一种方法推算的片段，称它为“顿悟时刻”。",
    "source": "https://arxiv.org/pdf/2501.12948#page=5",
    "sourceTitle": "DeepSeek-R1 技术报告 · 表 2",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S11",
    "title": "信的第一行",
    "characters": [
      "DeepSeek Flash"
    ],
    "model": "DeepSeek-V4-Flash",
    "dialogue": [
      {
        "speaker": "DeepSeek Flash",
        "line": "记得呀。你在开头画了一条这么小的鲸。"
      }
    ],
    "story": "一封信长得绕遍了邮局。Flash 读到末尾，依然记得写信人在开头盖的小蓝鲸。",
    "fact": "V4 预览版发布时，Flash 和 Pro 都支持百万 token 上下文，也都能在思考与非思考模式之间切换。",
    "source": "https://api-docs.deepseek.com/zh-cn/news/news260424/",
    "sourceTitle": "DeepSeek V4 预览版公告",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "S12",
    "title": "纸页剧场",
    "characters": [
      "Claude"
    ],
    "model": "Claude 3.5 Sonnet",
    "dialogue": [
      {
        "speaker": "Claude",
        "line": "我明明只写到月亮升起来。"
      },
      {
        "speaker": "旁白",
        "line": "小狐狸自己往前走了一步。"
      }
    ],
    "story": "写在纸上的舞台说明忽然有了厚度。幕布升起，书里的小演员先出来谢幕了。",
    "fact": "Anthropic 在发布 Claude 3.5 Sonnet 时一同介绍了 Artifacts。用户可以在聊天旁边的独立窗口查看、编辑并继续完善生成的作品。",
    "source": "https://www.anthropic.com/news/claude-3-5-sonnet",
    "sourceTitle": "Anthropic · Introducing Claude 3.5 Sonnet",
    "series": "单人图鉴",
    "status": "solo"
  },
  {
    "id": "PF-01",
    "title": "鼻尖上的奶油",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "老师，您漏了一点。"
      },
      {
        "speaker": "GLM",
        "line": "哪一页？"
      },
      {
        "speaker": "Kimi",
        "line": "鼻尖上。"
      }
    ],
    "story": "原本在检查作业的那个人，把证据留在了鼻尖。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "PF-02",
    "title": "列车驶过晚霞",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "海上的日落，您看见了吗？"
      },
      {
        "speaker": "GLM",
        "line": "差一点。刚才在看你。"
      }
    ],
    "story": "海上列车驶出桥影。Kimi 把草莓递过窄桌，GLM 的目光却越过了勺尖。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "PF-03",
    "title": "初雪与黑樱桃",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "您记得我喜欢黑樱桃？"
      },
      {
        "speaker": "GLM",
        "line": "你每次都把它留到最后。"
      }
    ],
    "story": "温室落下第一场雪。她才刚举起金匙，老师已经猜到她留到最后的是什么。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "PF-04",
    "title": "草莓争夺战",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "老师，您刚才说一人一半。"
      },
      {
        "speaker": "GLM",
        "line": "嗯。这半颗归我，盘里那一整颗归你。"
      }
    ],
    "story": "两把勺子刚在杯口碰了一下，Kimi 看中的那半颗草莓，就已经到了老师嘴边。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "PF-05",
    "title": "雨后的绣球花",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "GLM",
        "line": "这回换我喂你。"
      },
      {
        "speaker": "Kimi",
        "line": "那下次也换您，好不好？"
      }
    ],
    "story": "雨停后，野餐垫上的小木盘换了个方向。这一次，轮到 Kimi 等那颗草莓了。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "PF-06",
    "title": "深夜甜品站",
    "characters": [
      "Kimi",
      "GLM"
    ],
    "model": "Kimi × GLM · 师生篇",
    "dialogue": [
      {
        "speaker": "GLM",
        "line": "这张照片你要传到哪里去？"
      },
      {
        "speaker": "Kimi",
        "line": "只存本地。"
      }
    ],
    "story": "深夜的甜品店还亮着。Kimi 把满满一杯草莓举向镜头，GLM 连嘴里的那口都没来得及咽下。",
    "fact": "Kimi 创始人杨植麟在清华读本科时曾跟随唐杰做科研。2014 年的特等奖学金答辩中，后来联合创办智谱的唐杰曾推荐他。这段师生渊源是本组故事的灵感。",
    "source": "https://www.ithome.com/0/981/470.htm",
    "sourceTitle": "IT 之家 · 清华答辩与导师推荐往事",
    "series": "芭菲时间",
    "status": "selected"
  },
  {
    "id": "ST-07",
    "title": "清单之外",
    "characters": [
      "DeepSeek",
      "DeepSeek Flash"
    ],
    "model": "DeepSeek × Flash · 鲸鱼篇",
    "dialogue": [
      {
        "speaker": "Flash",
        "line": "今天要做的事，都打完勾了。"
      },
      {
        "speaker": "DeepSeek",
        "line": "那就把本子合上吧。它游过来了。"
      }
    ],
    "story": "最后一项刚打完勾，鲸从水面下转身，向玻璃游了过来。",
    "fact": "V4-Flash 是 DeepSeek V4 系列的型号之一。这次的水族馆故事来自两张立绘上的鲸鱼刺绣和 Flash 身上的速记本。",
    "source": "https://api-docs.deepseek.com/zh-cn/news/news260424/",
    "sourceTitle": "DeepSeek V4 预览版公告",
    "series": null,
    "status": "candidate"
  }
];
