import { craftById } from '../data/crafts';

export interface QuizResult {
  craftId: number;
  craftNameEN: string;
  craftNameCN: string;
  descriptionEN: string;
  descriptionCN: string;
  whyEN: string;
  whyCN: string;
}

/**
 * Tally craft scores from selected craft IDs (one per answered question).
 * Tie-break (deterministic):
 * 1. Highest total score (sum of selections).
 * 2. If still tied, the craft selected on the most recent question wins ("latest wins").
 */
export function getWinningCraftId(answers: number[]): number {
  if (answers.length === 0) {
    return 1;
  }

  const scores = new Map<number, number>();
  for (const craftId of answers) {
    scores.set(craftId, (scores.get(craftId) ?? 0) + 1);
  }

  const maxScore = Math.max(...scores.values());
  const tied = [...scores.entries()]
    .filter(([, score]) => score === maxScore)
    .map(([id]) => id);

  if (tied.length === 1) {
    return tied[0];
  }

  // Latest wins: walk answers from end to start
  for (let i = answers.length - 1; i >= 0; i--) {
    const id = answers[i];
    if (tied.includes(id)) {
      return id;
    }
  }

  return tied[0];
}

const whyTemplates: Record<
  number,
  { whyEN: string; whyCN: string }
> = {
  1: {
    whyEN: 'You notice beauty in small cuts and bold silhouettes.',
    whyCN: '你善于从细微剪裁与鲜明轮廓中发现美。',
  },
  2: {
    whyEN: 'You shape the world with playful, hands-on imagination.',
    whyCN: '你以俏皮、动手的方式塑造世界。',
  },
  3: {
    whyEN: 'You are a storyteller who lights up the space between shadow and light.',
    whyCN: '你是点亮光影之间故事的说书人。',
  },
  4: {
    whyEN: 'You value patience, grain, and forms that last.',
    whyCN: '你珍视耐心、木纹与历久之形。',
  },
  5: {
    whyEN: 'You appreciate depth built layer by layer.',
    whyCN: '你欣赏层层积淀的深度。',
  },
  6: {
    whyEN: 'You weave flexibility and structure into everyday grace.',
    whyCN: '你把柔韧与结构织入日常之雅。',
  },
  7: {
    whyEN: 'You see life in fine detail and patient stitchwork.',
    whyCN: '你在细针密线里看见生活之美。',
  },
  8: {
    whyEN: 'You lean toward timeless elegance and classic lines.',
    whyCN: '你偏爱历久弥新的典雅线条。',
  },
  9: {
    whyEN: 'You embrace surprise, color bursts, and happy accidents.',
    whyCN: '你拥抱惊喜、色块爆发与意外之美。',
  },
  10: {
    whyEN: 'You shelter others with warmth and painted poetry.',
    whyCN: '你以温暖与画意为他人遮风挡雨。',
  },
  11: {
    whyEN: 'You connect people through symmetry and blessing.',
    whyCN: '你以对称与祝福连结众人。',
  },
  12: {
    whyEN: 'You carry landscapes lightly—in hand and in spirit.',
    whyCN: '你轻盈地携山水于掌中与心间。',
  },
  13: {
    whyEN: 'You leave a personal mark—compact and unmistakable.',
    whyCN: '你留下紧凑而鲜明的个人印记。',
  },
  14: {
    whyEN: 'You find calm in flowing ink and mindful breath.',
    whyCN: '你在行墨与呼吸间找到宁静。',
  },
  15: {
    whyEN: 'You lift moods and dreams toward the open sky.',
    whyCN: '你把心情与梦想托向开阔天空。',
  },
  16: {
    whyEN: 'You glow brightest when sharing light with others.',
    whyCN: '你与他人分享光明时最为璀璨。',
  },
  17: {
    whyEN: 'You create hospitality through ritual and presence.',
    whyCN: '你以仪式与在场营造款待之道。',
  },
  18: {
    whyEN: 'You remember through scent and gentle atmosphere.',
    whyCN: '你以香气与柔和氛围铭记当下。',
  },
  19: {
    whyEN: 'You draw flowing lines and resist the ordinary.',
    whyCN: '你绘流动线条，抗拒平庸。',
  },
  20: {
    whyEN: 'You seek brilliance in color that endures through fire.',
    whyCN: '你追寻经火而不褪的璀璨色彩。',
  },
};

export function getResult(answers: number[]): QuizResult {
  const craftId = getWinningCraftId(answers);
  const craft = craftById.get(craftId);

  if (!craft) {
    throw new Error(`Unknown craft id: ${craftId}`);
  }

  const why = whyTemplates[craftId] ?? {
    whyEN: 'Your answers point to a craft that matches your creative rhythm.',
    whyCN: '你的回答指向一种契合你创作节奏的手艺。',
  };

  return {
    craftId,
    craftNameEN: craft.nameEN,
    craftNameCN: craft.nameCN,
    descriptionEN: craft.shortDescEN,
    descriptionCN: craft.shortDescCN,
    whyEN: why.whyEN,
    whyCN: why.whyCN,
  };
}
