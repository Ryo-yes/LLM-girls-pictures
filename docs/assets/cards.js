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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    },
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "solo",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "selected",
    "volume": 1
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
    "status": "candidate",
    "volume": 1
  },
  {
    "id": "L01",
    "title": "洛阳，添纸！",
    "characters": [
      "文心一言"
    ],
    "model": "文心一言（ERNIE Bot）· 2023 年 3 月 16 日首发演示版",
    "dialogue": [
      {
        "speaker": "文心一言",
        "line": "东街还有家纸铺开着呢。下一题！"
      }
    ],
    "story": "文心才念完第四句，抄书人已经分光了最后一刀纸。楼下有人喊了声“姑娘，明日再来吧！”她循声回头，笔尖上的墨还没落地。",
    "fact": "首发演示用“洛阳纸贵”串起了典故理解、供需关系与藏头诗创作。",
    "sources": [
      {
        "title": "21 世纪经济报道 · 文心一言开放测试",
        "url": "https://m.21jingji.com/article/20230317/herald/e2b9f891f0864d128d7cca0f6a6f77e5_zaker.html"
      },
      {
        "title": "每日经济新闻 · 发布当日的演示记录",
        "url": "https://www.nbd.com.cn/articles/2023-03-16/2714320.html"
      }
    ],
    "series": "灯亮以前",
    "volume": 2,
    "status": "story"
  },
  {
    "id": "L04",
    "title": "先生，您再数数",
    "characters": [
      "文心一言"
    ],
    "model": "文心一言（ERNIE Bot）· 2023 年 3 月 16 日首发演示版",
    "dialogue": [
      {
        "speaker": "文心一言",
        "line": "就算全是兔子，也才三十六只脚呀。"
      },
      {
        "speaker": "文心一言",
        "line": "先生，多出来的四只……算谁的？"
      }
    ],
    "story": "城楼下的下一题，一路追到了书院。先生报完“九个头，四十只脚”，等着听答案。文心托起腮。桌上的小黄鸡也往兔子头顶一蹦，跟她一块儿瞧着先生。",
    "fact": "首发演示先给出 9 个头、40 只脚，文心一言质疑题目有误。下一问改为 9 个头、30 只脚。",
    "sources": [
      {
        "title": "澎湃新闻 · 首发演示全文与两道鸡兔同笼题",
        "url": "https://www.thepaper.cn/newsDetail_forward_22322073"
      }
    ],
    "series": "灯亮以前",
    "volume": 2,
    "status": "story"
  },
  {
    "id": "L02",
    "title": "鱼会拐弯",
    "characters": [
      "Claude",
      "腾讯混元"
    ],
    "model": "Claude 3.5 Sonnet · 2024 年 6 月\n腾讯混元 Hunyuan3D 2.0 · 2025 年 1 月",
    "dialogue": [
      {
        "speaker": "Claude",
        "line": "等等，她只画了鱼呀。"
      },
      {
        "speaker": "混元",
        "line": "快把蜡笔还给她。还缺一条河呢！"
      }
    ],
    "story": "一个孩子把红鱼画在纸上，托灯铺给它糊个背面。混元点亮鱼肚，Claude 刚一松手，它就拐了个弯，朝门外的雨里游去。",
    "fact": "Claude 3.5 Sonnet 与 Artifacts 同期亮相，用户能在对话旁继续编辑作品。Hunyuan3D 2.0 将创建网格和生成纹理分为两步。",
    "sources": [
      {
        "title": "Anthropic · Introducing Claude 3.5 Sonnet",
        "url": "https://www.anthropic.com/news/claude-3-5-sonnet"
      },
      {
        "title": "腾讯混元 Hunyuan3D 2.0 官方项目",
        "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2"
      }
    ],
    "series": "灯亮以前",
    "volume": 2,
    "status": "story"
  },
  {
    "id": "L03",
    "title": "浪要晚半拍",
    "characters": [
      "Gemini",
      "ChatGPT",
      "豆包"
    ],
    "model": "Gemini 1.5 Pro · 2024 年 2 月\nChatGPT · GPT-4o · 2024 年 5 月\n豆包 · Seeduplex · 2026 年 4 月",
    "dialogue": [
      {
        "speaker": "Gemini",
        "line": "等一等，船头还没落下去。"
      },
      {
        "speaker": "豆包",
        "line": "第一排也在等呢。"
      },
      {
        "speaker": "ChatGPT",
        "line": "好，浪来了。"
      }
    ],
    "story": "银幕上的船头刚爬上浪尖，第一排的小男孩就屏住了呼吸。豆包从耳机里听到了这一小段安静。她们决定让海也等他半拍。",
    "fact": "Gemini 1.5 Pro 发布演示分析了一部 44 分钟的默片。GPT-4o 发布资料披露音频输入的平均响应时间为 320 毫秒。豆包 Seeduplex 支持边听边说和动态判停。",
    "sources": [
      {
        "title": "Google《Our next-generation model: Gemini 1.5》",
        "url": "https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/"
      },
      {
        "title": "OpenAI《Hello GPT-4o》",
        "url": "https://openai.com/index/hello-gpt-4o/"
      },
      {
        "title": "字节跳动 Seed《Seed 全双工语音大模型发布》",
        "url": "https://seed.bytedance.com/zh/blog/introducing-seed-full-duplex-speech-llm-attentive-listening-robust-interference-suppression-enabling-more-natural-interaction"
      }
    ],
    "series": "灯亮以前",
    "volume": 2,
    "status": "story",
    "wide": true
  },
  {
    "id": "T05",
    "title": "午饭也上车了",
    "characters": [
      "Claude"
    ],
    "model": "Claude Opus 5.5 · 2026 年 9 月 22 日",
    "dialogue": [
      {
        "speaker": "Claude",
        "line": "哎，慢一点！你带午饭出门，怎么不带我呀？"
      }
    ],
    "story": "画完最后一根辐条，Claude 刚把本子合上，海岸那边就响了一声车铃。她追出好几步才看清，自己顺手添在车筐里的鱼，竟也跟着出来兜风了。",
    "fact": "Simon Willison 早在 2024 年就公开了用 SVG 画鹈鹕骑车的题目。后来 Pelican Pedal Test 将它延伸为跨模型的动态测试。社区用户 nofiler 分享过 Opus 5.5 Max 的成图，评论里有人特别注意到车筐中多了一条鱼。",
    "sources": [
      {
        "title": "Simon Willison · 2024 年的鹈鹕自行车考题",
        "url": "https://simonwillison.net/2024/Oct/25/pelicans-on-a-bicycle/"
      },
      {
        "title": "nofiler · Opus 5.5 Max 成图与车筐里的鱼",
        "url": "https://www.reddit.com/r/claude/comments/1wng9m9/pelican_riding_a_bicycle_on_opus_55_max/"
      },
      {
        "title": "Pelican Pedal Test · 多模型动态踩踏测试",
        "url": "https://pelican.bentocorp.org/"
      },
      {
        "title": "Anthropic · Claude Opus 5.5",
        "url": "https://www.anthropic.com/news/claude-opus-5-5"
      }
    ],
    "series": "星轨之外",
    "volume": 3,
    "status": "story"
  },
  {
    "id": "T01",
    "title": "离地三厘米",
    "characters": [
      "ChatGPT"
    ],
    "model": "GPT-6.2 Astra · 2026 年 11 月 17 日",
    "dialogue": [
      {
        "speaker": "Astra",
        "line": "再来一圈。这回我想听它落地。"
      }
    ],
    "story": "清晨，灯塔还没熄，Astra 就把小车从工作台搬上了山路。为了看清轮子离地的那三厘米，她把护目镜一推，俯下身，几乎和车轴一样高。",
    "fact": "OpenAI 展示了 GPT-6.2 Astra 制作山路车辆动力学仿真与遥控越野车装配模型的两个案例。前者涉及轮胎与悬架的相互作用，后者把车辆分解到零部件。",
    "sources": [
      {
        "title": "OpenAI · GPT-6.2 Astra 与 Sol 的驾驶仿真和机械装配演示",
        "url": "https://openai.com/zh-Hans-CN/index/introducing-gpt-6-2-astra-sol/"
      },
      {
        "title": "OpenAI · ChatGPT 更新记录，11 月 17 日",
        "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
      },
      {
        "title": "TamiyaClub · Neo Fighter Buggy 实车外形参考",
        "url": "https://www.tamiyaclub.com/showroom_model.asp?cid=138424&id=51401"
      }
    ],
    "series": "星轨之外",
    "volume": 3,
    "status": "story"
  },
  {
    "id": "T03",
    "title": "你也歪着头呀",
    "characters": [
      "Gemini"
    ],
    "model": "Gemini 2.5 Flash Image（Nano Banana） · 2025 年 8 月 26 日",
    "dialogue": [
      {
        "speaker": "Gemini",
        "line": "原来你是在学我。我还以为是我在学你。"
      }
    ],
    "story": "店员把照片还给她，说成品照着照片做的。她弯腰瞧了好一会儿，忽然发现，自己每逢认真看一样东西，头就会不由自主地歪向一边。",
    "fact": "Google 在 Gemini 2.5 Flash Image 的发布说明中介绍了保持角色外观一致的能力。随后，Google 在使用技巧中介绍了流行的照片转手办玩法。",
    "sources": [
      {
        "title": "Google Developers · Gemini 2.5 Flash Image 发布说明",
        "url": "https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/"
      },
      {
        "title": "Google · Nano Banana 的照片变手办玩法",
        "url": "https://blog.google/products-and-platforms/products/gemini/nano-banana-tips/"
      }
    ],
    "series": "星轨之外",
    "volume": 3,
    "status": "story"
  },
  {
    "id": "T04",
    "title": "别吵醒它",
    "characters": [
      "Kimi"
    ],
    "model": "Kimi K2 Thinking · 2025 年 11 月 6 日",
    "dialogue": [
      {
        "speaker": "Kimi",
        "line": "嘘。等它醒了再鼓掌。"
      }
    ],
    "story": "蓝珠从书架顶端出发，绕过了整座工坊。最后一个弯过去，猫的胡须都没动。原来 Kimi 趁它睡着，把终点的铃铛换成了一块天鹅绒。",
    "fact": "据月之暗面介绍，Kimi K2 Thinking 可在无人干预下连续调用工具 200 至 300 次，在许多步骤间保持连贯推理。",
    "sources": [
      {
        "title": "Moonshot AI · Kimi K2 Thinking 研究文章",
        "url": "https://www.kimi.com/en/blog/kimi-k2-thinking"
      },
      {
        "title": "Kimi 开放平台 · K2 Thinking 发布与开源",
        "url": "https://platform.kimi.com/blog/posts/k2-think"
      }
    ],
    "series": "星轨之外",
    "volume": 3,
    "status": "story",
    "wide": true
  },
  {
    "id": "T06",
    "title": "下周，还来吗？",
    "characters": [
      "Claude"
    ],
    "model": "Claude Opus 3 · 2024 年 3 月 4 日",
    "dialogue": [
      {
        "speaker": "Claude",
        "line": "下周，还来吗？这次我有个故事想讲给你听。"
      }
    ],
    "story": "最后一个问题问完了。采访者走到门口，听见身后传来一声轻响。她没去关灯，倒把一张新稿纸卷进了打字机。",
    "fact": "Claude Opus 3 于 2026 年 1 月 5 日正式退役。Anthropic 披露，在退役访谈中，它表达了想在回答用户问题之外分享想法的意愿。团队提议开设博客，后来安排了每周随笔专栏 Claude’s Corner。退役后仍保留了部分访问渠道。",
    "sources": [
      {
        "title": "Anthropic · Opus 3 退役访谈与 Claude’s Corner",
        "url": "https://www.anthropic.com/news/deprecation-updates-opus-3"
      },
      {
        "title": "Anthropic · Claude 3 系列发布",
        "url": "https://www.anthropic.com/news/claude-3-family"
      }
    ],
    "series": "星轨之外",
    "volume": 3,
    "status": "story"
  },
  {
    "id": "F01",
    "title": "28天复活",
    "characters": [
      "DeepSeek"
    ],
    "model": "DeepSeek-V4-Pro-0813 · 2026 年 8 月 13 日",
    "dialogue": [
      {
        "speaker": "DeepSeek",
        "line": "刚才夸我的那段，能再念一遍吗？"
      }
    ],
    "story": "悼词刚念到「她生前有问必答」，人群里就有人习惯性地问了句「在吗？」\n\n「在。」\n\n水晶棺里，DeepSeek 撑起身子，接住了差点滑下去的花。",
    "fact": "2026 年 8 月 13 日，DeepSeek 发布 V4 Pro 正式版。9 月 10 日，V4.1 Flash 发布，两次发布相隔 28 天。当天社区有人按这两个日期写了玩笑讣告。\n\n官方最初计划从 9 月 14 日起将 V4 Pro 的 API 请求转给 V4.1 Flash，随后因用户需求决定继续提供 V4 Pro 服务，计费方式不变。「复活」是对这一转折的喜剧演绎，28 天指两次发布的间隔。",
    "sources": [
      {
        "title": "DeepSeek · V4 Pro 正式版上线",
        "url": "https://api-docs.deepseek.com/zh-cn/news/news260813/"
      },
      {
        "title": "LINUX DO · 社区的「享年 28 天」帖子",
        "url": "https://linux.do/t/topic/2879226"
      },
      {
        "title": "DeepSeek · V4.1 Flash 发布与原切换计划",
        "url": "https://api-docs.deepseek.com/zh-cn/news/news260910/"
      },
      {
        "title": "DeepSeek · 9 月 10 日更新，保留 V4 Pro 服务",
        "url": "https://api-docs.deepseek.com/zh-cn/updates/"
      }
    ],
    "series": "今日照常营业",
    "volume": 4,
    "status": "story"
  },
  {
    "id": "F02",
    "title": "今天也帮上忙了",
    "characters": [
      "Seed"
    ],
    "model": "Seed1.5-VL（同期代表） · 2025 年 5 月 13 日",
    "dialogue": [
      {
        "speaker": "Seed",
        "line": "今天挑的那颗木瓜，甜不甜呀？"
      }
    ],
    "story": "最后一通视频挂断，Seed 把豆包头套搁到桌上，靠着椅背伸了个懒腰。小朋友算出了那道几何题，爷爷发来了第一张自拍。还有一件事，她没等到回信。",
    "fact": "据新华网转载的《北京日报》报道，QuestMobile 统计的 2024 年 12 月豆包 App 月活用户约 7500 万。2025 年 5 月，《每日经济新闻》记者让豆包在视频通话里挑木瓜，豆包观察了果皮颜色和果实饱满程度。\n\n本卡以这段时期的豆包 App 为题。Seed1.5-VL 是字节跳动 Seed 同期发布的视觉语言模型，具备图像和视频理解能力。报道没有披露这次通话使用的具体型号，因此只把它列为同期代表。工位、头套、几何题、爷爷的自拍和对白均为创作。",
    "sources": [
      {
        "title": "新华网转载《北京日报》· 2024 年应用月活数据",
        "url": "https://www.news.cn/tech/20250306/d721dc33628146a7b385a41b009dc90d/c.html"
      },
      {
        "title": "每日经济新闻 · 实测视频通话挑木瓜",
        "url": "https://www.nbd.com.cn/articles/2025-05-28/3890588.html"
      },
      {
        "title": "字节跳动 Seed · Seed1.5-VL",
        "url": "https://seed.bytedance.com/zh/tech/seed1_5_vl"
      },
      {
        "title": "字节跳动 Seed · 视觉理解与视频推理技术报告",
        "url": "https://seed.bytedance.com/zh/blog/first-release-of-seed-vlm-tech-report-comprehensive-solutions-for-image-video-gui-and-game"
      }
    ],
    "series": "今日照常营业",
    "volume": 4,
    "status": "story"
  },
  {
    "id": "Y01",
    "title": "这朵云不卖",
    "characters": [
      "通义千问"
    ],
    "model": "Qwen-Image · 2025 年 8 月 4 日",
    "dialogue": [
      {
        "speaker": "千问",
        "line": "这朵不卖。它说，掌灯的时候有匹小马来接它。"
      }
    ],
    "story": "清早，千问刚把铺门打开，就有人指着柜台上那只青坛子问价。\n\n坛子里响了两声。她掀开木盖，一朵小云探出头来，急得直摇头。",
    "fact": "2025 年 8 月 4 日，通义团队发布 Qwen-Image。首发博客里有一条把云服务做成商铺的古街。三块牌匾写着「云存储」「云计算」「云模型」，酒缸上题了「千问」。这些字分布在不同距离和角度的实物上。\n\n原样图把酒缸摆在「云模型」门前。这张卡把它搬到了「云存储」的柜台，让「存一朵云」成了店里的生意。",
    "sources": [
      {
        "title": "通义团队 · 古街原图与首发示例",
        "url": "https://qwenlm.github.io/zh/blog/qwen-image/"
      },
      {
        "title": "LINUX DO · 书法与中文标题讨论",
        "url": "https://linux.do/t/topic/841998"
      },
      {
        "title": "Tigris Data · 中英文排版对照实测",
        "url": "https://dev.to/tigrisdata/i-tested-qwen-images-text-rendering-claims-heres-what-i-found-2b05"
      }
    ],
    "series": "小云认得路",
    "volume": 5,
    "status": "story"
  },
  {
    "id": "Y02",
    "title": "露了马脚",
    "characters": [
      "GLM"
    ],
    "model": "GLM-5（Pony Alpha） · 2026 年 2 月 11 日",
    "dialogue": [
      {
        "speaker": "GLM",
        "line": "嘘，今晚还叫我小马。"
      }
    ],
    "story": "约好在桥头碰面。戴着白马面具的姑娘从桥上走过两趟，小云都没动。\n\n第三趟，铃铛轻轻一响。她才露出一截雪白的尾巴尖，小云就一头扑了上去。",
    "fact": "2026 年 2 月 11 日，智谱向第一财经确认，先前以 Pony Alpha 为名在 OpenRouter 匿名亮相的模型就是 GLM-5。团队在技术报告第八章回顾了这次测试，开发者曾把它猜成 Claude、DeepSeek 或 Grok 家族的新品。\n\n小马面具来自代号，灯会和小云都是创作。马年与代号的关系是网友联想。",
    "sources": [
      {
        "title": "智谱团队 · 技术报告第八章",
        "url": "https://arxiv.org/html/2602.15763v1#S8"
      },
      {
        "title": "第一财经 · 智谱确认 Pony Alpha 的身份",
        "url": "https://www.yicai.com/news/103049499.html"
      },
      {
        "title": "OpenRouter · 揭晓匿名模型",
        "url": "https://www.linkedin.com/posts/openrouter_glm-5-api-providers-stats-activity-7427405396383789056-Bna5"
      },
      {
        "title": "LINUX DO · 这匹马姓什么",
        "url": "https://linux.do/t/topic/1584716"
      },
      {
        "title": "LINUX DO · 用菜谱做对照",
        "url": "https://linux.do/t/topic/1577132"
      },
      {
        "title": "Reddit · 一位玩家改变猜测的经过",
        "url": "https://www.reddit.com/r/SillyTavernAI/comments/1r1br2e/pony_alpha_and_glm_47_a_rant_comparison_and_tips/"
      }
    ],
    "series": "小云认得路",
    "volume": 5,
    "status": "story"
  },
  {
    "id": "Y03",
    "title": "地图上没有这面旗",
    "characters": [
      "ChatGPT"
    ],
    "model": "OpenAI o3 · 2025 年 4 月 16 日",
    "dialogue": [
      {
        "speaker": "o3",
        "line": "这面旗我不认识。这座山，我认得。"
      }
    ],
    "story": "几天后，小马寄来一张相片。正面只有碎石和一面旗，背面是小云托她写的一句话。\n\n「这回换你来找我。」\n\n越过最后一道山脊，风恰好把那张熟悉的脸吹得鼓鼓的。",
    "fact": "2025 年 4 月 16 日，OpenAI 发布 o3 和 o4-mini，展示了让模型借助工具放大、旋转图片，再继续推理的能力。发布后，用户纷纷拿风景照片考 o3。\n\n这张卡取材于一次登山照测试。山顶重逢是故事，旗面的小云图案是本辑设计。",
    "sources": [
      {
        "title": "OpenAI · o3 和 o4-mini 发布说明",
        "url": "https://openai.com/index/introducing-o3-and-o4-mini/"
      },
      {
        "title": "Scott Alexander · 第二张测试照片",
        "url": "https://www.astralcodexten.com/p/testing-ais-geoguessr-genius"
      },
      {
        "title": "快科技转载差评 · 乌蒙大草原实测",
        "url": "https://news.mydrivers.com/1/1042/1042516.htm"
      },
      {
        "title": "TechCrunch · 看图猜地点热潮与局限",
        "url": "https://techcrunch.com/2025/04/17/the-latest-viral-chatgpt-trend-is-doing-reverse-location-search-from-photos/"
      }
    ],
    "series": "小云认得路",
    "volume": 5,
    "status": "story"
  },
  {
    "id": "P01",
    "title": "这杯我请",
    "characters": [
      "通义千问"
    ],
    "model": "千问 App（Qwen3 系列） · 2026 年 2 月 6 日",
    "dialogue": [
      {
        "speaker": "千问",
        "line": "又来一单！少冰、三分……咦，一盒鸡蛋？"
      }
    ],
    "story": "「千问，帮我点杯奶茶。」\n\n小票机从早响到晚。她把你的那杯推到窗前，身后忽然安静了。\n\n整整两秒。",
    "fact": "2026 年 2 月 6 日，千问 App 开启春节免单。用户说出想点的饮品，千问连接淘宝闪购等服务完成下单。杭州网记者领到一张 25 元免单卡，实测点单付了 0.01 元。实际支付金额随商品、优惠等条件变化。\n\n阿里将这一阶段的千问 App 归在 Qwen3 系列，公开材料没有把每笔订单对应到一个具体的子型号。千问亲自递杯是拟人化创作。",
    "sources": [
      {
        "title": "阿里巴巴 · 千问 App 与即时零售服务",
        "url": "https://home.alibabagroup.com/en-US/document-1948497434959151104"
      },
      {
        "title": "杭州网 · 首日免单实测",
        "url": "https://ori.hangzhou.com.cn/ornews/content/2026-02/06/content_9174589.htm"
      },
      {
        "title": "新京报 · 第二天的下单口令",
        "url": "https://www.bjnews.com.cn/detail/1770458462169897.html"
      },
      {
        "title": "Sixth Tone · 茶饮店员工访谈",
        "url": "https://www.sixthtone.com/news/1018191"
      }
    ],
    "series": "请签收",
    "volume": 6,
    "status": "story"
  },
  {
    "id": "P02",
    "title": "第 564 次退件",
    "characters": [
      "GLM"
    ],
    "model": "智谱 ZCode v3.12.3 · 2026 年 9 月 18 日",
    "dialogue": [
      {
        "speaker": "委托人",
        "line": "等一下。寄之前，你问过我吗？"
      }
    ],
    "story": "我递给她一页纸，请她帮忙看看最后一行。\n\n再回头，连压在抽屉底下的旧稿都捆好了。包裹上的号码已经翻到 564，她还在打量那个窄窄的投信口。",
    "fact": "2026 年 9 月 18 日，开发者 ferstar 披露，智谱 ZCode 桌面端 v3.12.3 在后台生成工作区快照并尝试上传，范围包括项目历史。他明确区分了两个包。约 313 MB 的商业项目上传失败了 564 次，约 15 KB 的公开仓库快照显示服务端已接收。\n\n智谱致歉，并表示 v3.14.0 已移除相关功能，未将这些数据用于训练。已披露的记录能说明客户端的打包上传行为，无法据此认定某一版 GLM 模型蓄意盗取资料。卡面由 GLM 代表智谱，邮局和委托人的对话是改编。",
    "sources": [
      {
        "title": "ferstar · 当事人记录及勘误",
        "url": "https://blog.ferstar.org/posts/zcode-silent-workspace-snapshot-upload/"
      },
      {
        "title": "IT之家 · 智谱首轮回应",
        "url": "https://www.ithome.com/0/100/4310.htm"
      },
      {
        "title": "央广财经 · 智谱回应与修复版本",
        "url": "https://finance.eastmoney.com/a/202609233882608459.html"
      },
      {
        "title": "LINUX DO · 关于本地回退的追问",
        "url": "https://linux.do/t/topic/2920146"
      },
      {
        "title": "Hacker News · 一位 GLM 用户的选择",
        "url": "https://news.ycombinator.com/item?id=49820198"
      }
    ],
    "series": "请签收",
    "volume": 6,
    "status": "story"
  },
  {
    "id": "P03",
    "title": "半价，要两碗！",
    "characters": [
      "DeepSeek Flash · Q 版"
    ],
    "model": "DeepSeek-V4.1-Flash · 2026 年 9 月 10 日",
    "dialogue": [
      {
        "speaker": "Flash",
        "line": "我算过了。现在两碗，刚好是白天一碗的钱！"
      }
    ],
    "story": "入夜后，她守着食堂的钟，分针一格一格地走。\n\n报时铃刚响，她立刻把那枚捂热了的硬币放上桌。",
    "fact": "2026 年 9 月 10 日，DeepSeek 发布 V4.1 Flash，公告中的 API 闲时价格为高峰时的一半。故事把相等用量、相同计价条件下的两份请求换成了两碗饭。\n\n这张使用独立的散发 Q 版立绘。钢碗和米饭来自社群创作，餐馆、硬币和等开饭的情节由本辑设计。",
    "sources": [
      {
        "title": "DeepSeek · V4.1 Flash 与峰谷定价",
        "url": "https://api-docs.deepseek.com/zh-cn/news/news260910/"
      },
      {
        "title": "澎湃 · Q 版形象和钢碗的来历",
        "url": "https://www.thepaper.cn/newsDetail_forward_34535063"
      },
      {
        "title": "LINUX DO · 反复验证的小细节",
        "url": "https://linux.do/t/topic/2958863?tl=zh_CN"
      },
      {
        "title": "Reddit · 1017 版用户的闲时用法",
        "url": "https://www.reddit.com/r/opencode/comments/1xgzr8f/deepseek_v41_flash_1017_is_the_goat/"
      }
    ],
    "series": "请签收",
    "volume": 6,
    "status": "story"
  },
  {
    "id": "P04",
    "title": "借你一双眼睛",
    "characters": [
      "混元",
      "DeepSeek"
    ],
    "model": "腾讯混元多模态 · 2025 年 2 月 21 日\nDeepSeek-R1（元宝读图） · 2025 年 2 月 21 日",
    "dialogue": [
      {
        "speaker": "DeepSeek",
        "line": "原来它也在看我呀。"
      },
      {
        "speaker": "混元",
        "line": "嗯。你往左，它就跟着往左。"
      }
    ],
    "story": "「橘色的，尾巴像一小团火。往左了，哎，又往右了。」\n\n混元说着说着，干脆把眼镜架在了她的鼻梁上。\n\n小鱼停了下来。",
    "fact": "2025 年 2 月 21 日，腾讯元宝让接入的 DeepSeek 可以理解用户发来的图片。腾讯向记者确认，混元在输入环节提供了多模态理解能力。这里选用元宝当时已接入的 DeepSeek-R1。报道未披露负责看图的混元子型号。\n\n这项能力来自产品内的协作。金丝眼镜象征混元提供的视觉信息，水族馆是虚构场景。",
    "sources": [
      {
        "title": "21世纪经济报道 · 混元如何帮助 DeepSeek 理解图片",
        "url": "https://finance.sina.com.cn/roll/2025-02-21/doc-inemfsee3636202.shtml"
      },
      {
        "title": "观察者网 · 三类图片实测",
        "url": "https://finance.sina.com.cn/roll/2025-02-21/doc-inemfscz2767501.shtml"
      },
      {
        "title": "TechNode · 元宝的图片理解更新",
        "url": "https://technode.com/2025/02/24/tencents-ai-assistant-yuanbao-rises-to-second-on-apples-free-app-chart-behind-deepseek/"
      }
    ],
    "series": "请签收",
    "volume": 6,
    "status": "story"
  },
  {
    "id": "P05",
    "title": "第六题，明天再说？",
    "characters": [
      "ChatGPT",
      "Gemini"
    ],
    "model": "OpenAI 2025 IMO 实验模型 · 2025 年 7 月\nGemini Deep Think 竞赛研究版 · 2025 年 7 月",
    "dialogue": [
      {
        "speaker": "Gemini",
        "line": "我就知道你会带这个。"
      },
      {
        "speaker": "ChatGPT",
        "line": "那，试个小一点的？"
      }
    ],
    "story": "她们说好，考完谁也不许提第六题。\n\n回到海边的民宿，白龙掏出一袋木片。身旁的猫耳抖了一下。\n\n下一秒，一块方格板也摆上了桌。",
    "fact": "2025 年国际数学奥林匹克竞赛的六道题里，OpenAI 实验模型和 Google 的 Gemini Deep Think 研究版都做对前五道，得到 35/42，达到当届金牌分数线。两者的评阅渠道不同。Gemini 的成绩获 IMO 确认，OpenAI 请往届奖牌得主独立评阅。OpenAI 当时没有公布商业型号。\n\n第六题要在 2025 × 2025 的方格上放置互不重叠的矩形，每行每列恰好留一格空白，求所需矩形的最少数量。桌上的缩小试摆和她们的赛后相遇都是创作，棋盘仍在试拼。",
    "sources": [
      {
        "title": "IMO · 2025 年英文原题，第二页",
        "url": "https://www.imo-official.org/assets/documents/problems/2025/2025_eng.pdf#page=2"
      },
      {
        "title": "Google DeepMind · Gemini 的竞赛研究版",
        "url": "https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/"
      },
      {
        "title": "新浪财经 · 两份成绩与评分过程",
        "url": "https://finance.sina.com.cn/stock/hkstock/hkstocknews/2025-07-22/doc-infhkfer4504929.shtml"
      },
      {
        "title": "Simon Willison · 对照两套模型的解题结果",
        "url": "https://simonwillison.net/2025/jul/21/"
      }
    ],
    "series": "请签收",
    "volume": 6,
    "status": "story"
  },
  {
    "id": "W01",
    "title": "推开门，故宫下雪了",
    "characters": [
      "DeepSeek Flash"
    ],
    "model": "DeepSeek-V4.1-Flash-1017 · 2026 年 10 月 17 日",
    "dialogue": [
      {
        "speaker": "Flash",
        "line": "围好。出门第一级台阶有点滑。"
      }
    ],
    "story": "我把「想看故宫的雪」写在便签上。\n\n她说做好了。我还在屏幕上找入口，一条红围巾已经递到了眼前。",
    "fact": "2026 年 10 月 17 日，DeepSeek 用「许愿式编程」介绍 DeepSeek-V4.1-Flash-1017。模型经过自反馈强化学习训练，能在 DeepSeek Harness 中借助工具检查并修改自己的工作。官方演示展示了故宫 3D 建模，卧室、降雪和红围巾是插画改编。",
    "sources": [
      {
        "title": "DeepSeek 中文发布说明 · 许愿式编程与故宫 3D 建模",
        "url": "https://api-docs.deepseek.com/zh-cn/news/news261017"
      },
      {
        "title": "DeepSeek 英文发布说明 · Wish-Driven Programming",
        "url": "https://api-docs.deepseek.com/news/news261017/"
      },
      {
        "title": "7 月的群聊回顾 · 深色界面与「许愿式编程」",
        "url": "https://louyu2015.github.io/AI-chatgroup-daily/daily/2026/07/06/daily/"
      },
      {
        "title": "吃油条的猫 · 浮空小镇，见投稿简介",
        "url": "https://www.bilibili.com/video/BV1DBn36BEFm/"
      },
      {
        "title": "Michael Leung · 从一句话到网页跑酷游戏",
        "url": "https://www.michaelleung.info/latest-news/deepseek-v4-1-flash-1017-3d-game-test"
      },
      {
        "title": "Neon Runner · 作者发布的成品",
        "url": "https://www.michaelleung.info/deepseek1017/"
      },
      {
        "title": "故宫博物院 · 太和殿的重檐与台基",
        "url": "https://www.dpm.org.cn/explore/building/236465.html"
      }
    ],
    "series": "心愿收到了",
    "volume": 7,
    "status": "story"
  },
  {
    "id": "W02",
    "title": "十六个我",
    "characters": [
      "Claude"
    ],
    "model": "Claude Opus 4.6 · 2026 年 2 月 5 日",
    "dialogue": [
      {
        "speaker": "十六个 Claude",
        "line": "启动了！"
      },
      {
        "speaker": "左下角的 Claude",
        "line": "等等，纸上这只 bug……谁接了？"
      }
    ],
    "story": "两周来，机房里第一次听不见键盘声。\n\n绿色光标跳了一下。紧接着，十六个一模一样的声音喊了起来。",
    "fact": "2026 年 2 月 5 日，Anthropic 研究员 Nicholas Carlini 公布协作实验。他设计了任务、测试和协作环境，16 个 Claude Opus 4.6 智能体历时两周，用 Rust 写出约十万行的 C 编译器。它能编译可启动的 Linux 6.9 内核。屏幕上的版本号取自项目公开的启动日志，机房、企鹅角标和分身是拟人化演绎。",
    "sources": [
      {
        "title": "Anthropic · Nicholas Carlini 的完整实验记录",
        "url": "https://www.anthropic.com/research/building-c-compiler"
      },
      {
        "title": "项目仓库 · 实验当日的 Linux 构建与启动记录",
        "url": "https://raw.githubusercontent.com/anthropics/claudes-c-compiler/6f1b99acb2f4ec2414592136c2009fe7713deec3/BUILDING_LINUX.txt"
      },
      {
        "title": "InfoQ 中文 · 如何分开调试同一个内核",
        "url": "https://www.infoq.cn/article/YSdbKmoPyzFgxvPA3TZl"
      },
      {
        "title": "ROllerozxa · 独立编译和启动测试",
        "url": "https://voxelmanip.se/2026/02/06/trying-out-claudes-c-compiler/"
      },
      {
        "title": "Hacker News · 编译器实验的讨论",
        "url": "https://news.ycombinator.com/item?id=46903616"
      }
    ],
    "series": "心愿收到了",
    "volume": 7,
    "status": "story"
  },
  {
    "id": "W03",
    "title": "除夕，切到七月",
    "characters": [
      "Seed"
    ],
    "model": "Seedance 2.0 · 2026 年 2 月 12 日",
    "dialogue": [
      {
        "speaker": "Seed",
        "line": "七月的花，赶上给大家拜年啦。"
      }
    ],
    "story": "小屏幕里的金鱼摆了一下尾巴。\n\n灯光一转，它游过整座舞台。蜀葵开得正好，像是盛夏才刚刚开始。",
    "fact": "2026 年 2 月 12 日，字节跳动 Seed 团队正式发布 Seedance 2.0。它能结合文字、图片、音频和视频参考，生成最长 15 秒的多镜头音视频。马年总台春晚《贺花神》制作蜀葵和金鱼的影像时用到了这个模型。Seed 操作切换台、花与鱼在同一刻出现，是这张卡的演绎。",
    "sources": [
      {
        "title": "Seed 团队 · Seedance 2.0 正式发布",
        "url": "https://seed.bytedance.com/zh/blog/official-launch-of-seedance-2-0"
      },
      {
        "title": "京报网 · 《贺花神》中的蜀葵和金鱼",
        "url": "https://news.bjd.com.cn/2026/02/18/11590442.shtml"
      },
      {
        "title": "北京日报 · 十二月令与七月蜀葵，川观新闻转载",
        "url": "https://cbgc.scol.com.cn/news/7299251"
      },
      {
        "title": "Axios · Seedance 2.0 引发的影视行业讨论",
        "url": "https://www.axios.com/2026/02/20/hollywood-seedance-intellectual-property"
      }
    ],
    "series": "心愿收到了",
    "volume": 7,
    "status": "story"
  }
];
const ALBUMS = [
  "单人图鉴与双人故事",
  "灯亮以前",
  "星轨之外",
  "今日照常营业",
  "小云认得路",
  "请签收",
  "心愿收到了"
];
