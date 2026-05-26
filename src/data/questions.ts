export interface QuestionOption {
  textEN: string;
  textCN: string;
  craftId: number;
}

export interface Question {
  id: number;
  textEN: string;
  textCN: string;
  options: QuestionOption[];
}

/** 12 indirect/fun questions — each option maps to exactly one craft (1–20). */
export const questions: Question[] = [
  {
    id: 1,
    textEN: 'Your ideal weekend corner looks like…',
    textCN: '你理想的周末角落更像……',
    options: [
      {
        textEN: 'A quiet tea nook with steam rising',
        textCN: '一缕茶烟升起的安静茶角',
        craftId: 17,
      },
      {
        textEN: 'A sunny window with plants and soft light',
        textCN: '阳光、绿植与柔光的窗边',
        craftId: 10,
      },
      {
        textEN: 'One beautiful object on an uncluttered desk',
        textCN: '整洁桌上一件精致小物',
        craftId: 13,
      },
      {
        textEN: 'A vibrant stall bursting with colors',
        textCN: '色彩缤纷、热闹缤纷的摊位',
        craftId: 9,
      },
    ],
  },
  {
    id: 2,
    textEN: 'If you were a weather type, you’d be…',
    textCN: '若你是一种天气，你更像……',
    options: [
      {
        textEN: 'Gentle morning mist',
        textCN: '清晨薄雾',
        craftId: 18,
      },
      {
        textEN: 'Bright midday sun ready to soar',
        textCN: '正午晴空、蓄势高飞',
        craftId: 15,
      },
      {
        textEN: 'A warm festival night glow',
        textCN: '节庆夜间的温暖灯火',
        craftId: 16,
      },
      {
        textEN: 'Crisp autumn wind through trees',
        textCN: '穿过林间的清秋风',
        craftId: 4,
      },
    ],
  },
  {
    id: 3,
    textEN: 'Pick a superpower that feels most “you”:',
    textCN: '选一种最像你的“超能力”：',
    options: [
      {
        textEN: 'Making beauty from almost nothing',
        textCN: '几乎从无到有变出美',
        craftId: 1,
      },
      {
        textEN: 'Bringing stories to life for others',
        textCN: '为他人把故事演活',
        craftId: 3,
      },
      {
        textEN: 'Weaving many strands into one whole',
        textCN: '把许多线缕织成一体',
        craftId: 6,
      },
      {
        textEN: 'Adding color that never fades',
        textCN: '添上历久不褪的色彩',
        craftId: 20,
      },
    ],
  },
  {
    id: 4,
    textEN: 'Your phone wallpaper would probably be…',
    textCN: '你的手机壁纸更可能是……',
    options: [
      {
        textEN: 'Minimal ink strokes on blank space',
        textCN: '留白上的简约墨迹',
        craftId: 14,
      },
      {
        textEN: 'An intricate repeating floral pattern',
        textCN: '繁复重复的花纹图案',
        craftId: 7,
      },
      {
        textEN: 'One bold symmetrical symbol',
        textCN: '一枚醒目的对称符号',
        craftId: 11,
      },
      {
        textEN: 'Whimsical handmade little creatures',
        textCN: '俏皮手作的小生灵',
        craftId: 2,
      },
    ],
  },
  {
    id: 5,
    textEN: 'At a festival booth you’re drawn to…',
    textCN: '在节庆摊位前，你会走向……',
    options: [
      {
        textEN: 'Something glossy you can layer in minutes',
        textCN: '几分钟就能层层髹涂的光泽之物',
        craftId: 5,
      },
      {
        textEN: 'Something you can open and paint on',
        textCN: '能展开挥毫绘意的物件',
        craftId: 12,
      },
      {
        textEN: 'A calm ritual someone demonstrates slowly',
        textCN: '旁人缓缓演示的静仪',
        craftId: 17,
      },
      {
        textEN: 'A glowing object for the evening',
        textCN: '为夜晚而发光的东西',
        craftId: 16,
      },
    ],
  },
  {
    id: 6,
    textEN: 'Friends describe your vibe as…',
    textCN: '朋友形容你的气质更像……',
    options: [
      {
        textEN: 'Classic and refined, like fine porcelain',
        textCN: '经典雅致，如细瓷',
        craftId: 8,
      },
      {
        textEN: 'Flexible and practical, bending not breaking',
        textCN: '柔韧务实，弯而不折',
        craftId: 6,
      },
      {
        textEN: 'Bold patterns that surprise people',
        textCN: '令人惊喜的大胆纹样',
        craftId: 19,
      },
      {
        textEN: 'Subtle scent that lingers gently',
        textCN: '若有若无、悠长的气息',
        craftId: 18,
      },
    ],
  },
  {
    id: 7,
    textEN: 'You’d rather spend an hour…',
    textCN: '你更愿意花一小时……',
    options: [
      {
        textEN: 'Shaping something solid with tools',
        textCN: '用工具塑造坚实的物件',
        craftId: 4,
      },
      {
        textEN: 'Drawing wax lines before a color reveal',
        textCN: '画蜡线等待染色揭晓',
        craftId: 19,
      },
      {
        textEN: 'Stitching one small perfect detail',
        textCN: '绣出一处精致细节',
        craftId: 7,
      },
      {
        textEN: 'Painting on a curved, portable surface',
        textCN: '在弧形可携的面上作画',
        craftId: 12,
      },
    ],
  },
  {
    id: 8,
    textEN: 'Your souvenir from a trip is usually…',
    textCN: '旅行纪念品你通常会选……',
    options: [
      {
        textEN: 'A tiny sculpted mascot',
        textCN: '迷你雕塑吉祥物',
        craftId: 2,
      },
      {
        textEN: 'A stamped mark with your initials',
        textCN: '钤有你名字首字的印记',
        craftId: 13,
      },
      {
        textEN: 'A swatch of unexpected dyed cloth',
        textCN: '意外染纹的布样',
        craftId: 9,
      },
      {
        textEN: 'A jewel-toned enamel trinket',
        textCN: '宝石色调的珐琅小物',
        craftId: 20,
      },
    ],
  },
  {
    id: 9,
    textEN: 'In a group project you naturally…',
    textCN: '在团队项目中你自然会……',
    options: [
      {
        textEN: 'Design the visual pattern everyone follows',
        textCN: '设计大家遵循的视觉纹样',
        craftId: 7,
      },
      {
        textEN: 'Tie loose ends into a neat finish',
        textCN: '把散线头收成利落结尾',
        craftId: 11,
      },
      {
        textEN: 'Add the splash of color at the end',
        textCN: '在最后添上点睛色彩',
        craftId: 9,
      },
      {
        textEN: 'Lift everyone’s spirits skyward',
        textCN: '把大家情绪托向天空',
        craftId: 15,
      },
    ],
  },
  {
    id: 10,
    textEN: 'Pick a sound that calms you:',
    textCN: '选一种让你平静的声音：',
    options: [
      {
        textEN: 'Rain on paper and bamboo',
        textCN: '雨落纸伞与竹骨',
        craftId: 10,
      },
      {
        textEN: 'A storyteller’s voice behind a screen',
        textCN: '幕布后说书人的嗓音',
        craftId: 3,
      },
      {
        textEN: 'Scissors snipping in rhythm',
        textCN: '剪刀有节奏的咔嚓',
        craftId: 1,
      },
      {
        textEN: 'Festival drums and lantern rustle',
        textCN: '节庆鼓点与花灯轻响',
        craftId: 16,
      },
    ],
  },
  {
    id: 11,
    textEN: 'Your dream gift to receive is…',
    textCN: '你最想收到的礼物是……',
    options: [
      {
        textEN: 'A cup with timeless blue patterns',
        textCN: '经典蓝纹的茶杯',
        craftId: 8,
      },
      {
        textEN: 'A cord charm for good connection',
        textCN: '寓意相连结的绳结挂件',
        craftId: 11,
      },
      {
        textEN: 'A framed paper silhouette of joy',
        textCN: '装裱的喜庆剪纸',
        craftId: 1,
      },
      {
        textEN: 'A hand-painted folding scene',
        textCN: '手绘可展的山水小景',
        craftId: 12,
      },
    ],
  },
  {
    id: 12,
    textEN: 'When learning something new you prefer…',
    textCN: '学新东西时你更偏好……',
    options: [
      {
        textEN: 'Copying elegant strokes until they flow',
        textCN: '临摹笔画直至行墨流畅',
        craftId: 14,
      },
      {
        textEN: 'Pinching and shaping by feel',
        textCN: '凭手感捏塑成型',
        craftId: 2,
      },
      {
        textEN: 'Filling tiny cells with careful color',
        textCN: '小心翼翼填染小格',
        craftId: 20,
      },
      {
        textEN: 'Building gloss layer by layer',
        textCN: '一层层堆叠光泽',
        craftId: 5,
      },
    ],
  },
];

export const TOTAL_QUESTIONS = questions.length;
