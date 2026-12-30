import { posts } from './posts';

type Outline = {
  id: string;
  name: string;
  en: string;
  intro: string;
  lead: string;
  chapters: [string, [string, string][]][];
  reading: [string, string];
};

const outlines: Outline[] = [
  {
    id: 'foundations', name: '人工智能基础', en: 'Foundations',
    intro: '假设你要预测明天的用电量。一个模型把过去每天的数字背得滚瓜烂熟，另一个只学到了气温和用电量的大致关系。想知道谁预测得更准，得把最近一段时间的数据留到最后，先不让它们看。',
    lead: 'generalization',
    chapters: [
      ['机器怎样学习', [
        ['ai-history', '从达特茅斯会议到深度学习，研究者怎样定义智能？'],
        ['generalization', '为什么训练时几乎全对的模型，一上线就频频出错？'],
        ['learning-types', '没有人给出答案，机器还能学到什么？'],
      ]],
      ['从误差到反馈', [
        ['backpropagation', '神经网络怎样把一次错误分摊给数百万个参数？'],
        ['entropy', '信息熵怎样衡量一次猜测有多难？'],
        ['reinforcement', '强化学习怎样奖励很久以前的正确选择？'],
      ]],
    ],
    reading: ['weekly-2026-12-27', 'Hydra'],
  },
  {
    id: 'models', name: '模型与架构', en: 'Architectures',
    intro: '读到“奖杯放不进箱子，因为它太大了”，你知道“它”指奖杯。把“大”改成“小”，答案就变了。Transformer 的注意力机制让每个词在不同的上下文里，从其他词那里获取不同的信息。',
    lead: 'llm-explained',
    chapters: [
      ['把语言变成数字', [
        ['llm-explained', '大语言模型简单拆解'],
        ['embeddings', '模型怎样用一串数字表示一个词？'],
        ['attention', 'Transformer 怎样判断一句话里的“它”指什么？'],
        ['sequence-models', '从 RNN 到 Transformer，语言模型怎样记住上文？'],
      ]],
      ['不同的模型结构', [
        ['moe', '混合专家模型每次只用一部分参数，为什么也能回答问题？'],
        ['diffusion', '扩散模型怎样从噪声里画出一幅画？'],
        ['multimodal', '图像、语音和文字怎样进入同一个模型？'],
      ]],
    ],
    reading: ['weekly-2026-12-20', 'AI 开始学会'],
  },
  {
    id: 'training', name: '训练与推理', en: 'Training & Inference',
    intro: '给模型看几道算术题和标准解法，它可以学着模仿。也可以让它自己试十种解法，程序只核对最后的数字。这两种训练给出的反馈不同，模型学到的解题习惯也可能不同。',
    lead: 'post-training',
    chapters: [
      ['从语料到助手', [
        ['pretraining', '预测下一个词，为什么能学到这么多知识？'],
        ['post-training', '预训练之后，模型怎样学会听懂指令？'],
        ['preferences', '从 RLHF 到 DPO，人的偏好怎样影响模型？'],
      ]],
      ['答案是怎样产生的', [
        ['reasoning-budget', '多给模型一点思考时间，它会答得更准吗？'],
        ['distillation', '小模型怎样向大模型学习？'],
        ['benchmarks', '模型考了高分，怎么判断它有没有见过原题？'],
      ]],
    ],
    reading: ['weekly-2026-12-20', 'Anthropic 开始'],
  },
  {
    id: 'agents', name: '智能体', en: 'AI Agents',
    intro: '让模型分析昨天的销售额，它要先找到表，选对日期，再核对结果。如果查到的是空表，下一步该换个数据源，还是告诉你昨天没有销售？这个判断恰好能看出，哪些决定由程序预先写好，哪些交给模型临场做。',
    lead: 'agent-loop',
    chapters: [
      ['从对话到行动', [
        ['agent-loop', '大模型怎样一步步完成任务？拆解一次智能体的工作循环'],
        ['react', 'ReAct 怎样让观察结果改变下一步行动？'],
        ['workflows', '什么时候该用固定工作流，什么时候让智能体自己规划？'],
      ]],
      ['记忆、工具与环境', [
        ['agent-memory', '智能体应该记住哪些事？'],
        ['rag', 'RAG 为什么有时查对了资料却答错了问题？'],
        ['tools', '从函数调用到 MCP，工具怎样接入智能体？'],
      ]],
      ['多智能体协作', [
        ['agent-architectures', '谁来分派任务？几种常见的多智能体架构'],
        ['agent-swarm-history', 'Agent Swarm 简史'],
        ['agent-division', '没有预先指定角色，智能体能学会分工吗？'],
      ]],
    ],
    reading: ['monthly-2026-11', '三、多个聪明人'],
  },
  {
    id: 'infra', name: 'AI 基础设施', en: 'Infrastructure',
    intro: '两个人调用同一个模型，一个发来一句问候，另一个附上了一整份年报。即使都只需要一句回答，后者也往往要等得更久。要理解这段等待，得分开看模型读完输入和逐字生成答案的过程。',
    lead: 'inference-cost',
    chapters: [
      ['算力和存储', [
        ['gpu', '为什么训练神经网络常用 GPU？'],
        ['hbm', '显存容量和带宽分别限制了什么？'],
        ['distributed-training', '一张卡放不下的模型，怎样分给上千张卡？'],
      ]],
      ['推理的成本', [
        ['inference-cost', '大模型读完一份年报，时间和显存花在了哪里？'],
        ['kv-cache', 'KV Cache 怎样省掉重复计算？'],
        ['quantization', '模型量化能省多少钱，又会损失什么？'],
      ]],
    ],
    reading: ['weekly-2026-12-27', 'SK 海力士'],
  },
  {
    id: 'frontiers', name: '前沿与交叉科学', en: 'Frontiers',
    intro: '机器人伸手推杯子，下一刻杯子可能滑走，也可能翻倒。如果能在行动前预测几种推法各自的后果，机器人就有机会先挑出稳妥的那一种。这是世界模型在规划中的一种用法。',
    lead: 'world-models',
    chapters: [
      ['预测与行动', [
        ['world-models', '世界模型怎样让机器人在动手前先试一遍？'],
        ['embodied-ai', '为什么在模拟器里学会的动作，到了现实中会失灵？'],
        ['continual-learning', '机器能不能学会新技能，又不忘掉旧本领？'],
      ]],
      ['科学发现与智能边界', [
        ['ai-science', '从提出假说到验证实验，AI 能参与哪几步？'],
        ['interpretability', '研究者怎样追踪神经网络中的一个概念？'],
        ['alignment', '怎样判断模型真的理解了人的目标？'],
      ]],
    ],
    reading: ['weekly-2026-12-27', '量子实验'],
  },
];

const bySlug = new Map(posts.filter(p => p.section === 'ai').map(p => [p.slug, p]));
const assigned = new Set<string>();

export const topics = outlines.map(({ id, name, en, intro, lead, chapters, reading }, index) => {
  let order = 0;
  const groups = chapters.map(([heading, entries]) => ({
    heading,
    items: entries.map(([slug, plan]) => {
      if (assigned.has(slug)) throw new Error('Duplicate topic entry: ' + slug);
      assigned.add(slug);
      const post = bySlug.get(slug);
      return { slug, order: ++order, title: post?.title ?? plan, post };
    }),
  }));
  const items = groups.flatMap(g => g.items);
  const first = items.find(item => item.slug === lead);
  if (!first) throw new Error('Unknown featured topic entry: ' + lead);
  const published = items.flatMap(item => item.post ? [item.post] : []);
  const issue = bySlug.get(reading[0]);
  const heading = issue?.article.getHeadings().find(h => h.text.startsWith(reading[1]));
  const related = issue && {
    title: heading?.text ?? issue.title,
    url: issue.url + (heading ? '#' + heading.slug : ''),
    date: issue.date,
  };
  return {
    id, name, en, intro, groups, first, published, related,
    number: String(index + 1).padStart(2, '0'),
    url: '/ai/topics/' + id + '/',
    updated: published.map(p => p.date).sort().at(-1),
  };
});
