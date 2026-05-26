export interface Craft {
  id: number;
  nameEN: string;
  nameCN: string;
  shortDescEN: string;
  shortDescCN: string;
  microMakeSuggestionEN: string;
  microMakeSuggestionCN: string;
  svgIconPath: string;
}

export const crafts: Craft[] = [
  {
    id: 1,
    nameEN: 'Paper Cutting',
    nameCN: '剪纸',
    shortDescEN:
      'Delicate folk art where scissors or knives transform paper into auspicious symbols and stories.',
    shortDescCN: '以剪刀或刻刀将纸张化为吉祥图案与故事的民间精巧艺术。',
    microMakeSuggestionEN: 'Try a mini window-flower cut in 2 minutes at our booth.',
    microMakeSuggestionCN: '展台可体验两分钟剪一枚迷你窗花。',
    svgIconPath: '/assets/icons/craft-01.svg',
  },
  {
    id: 2,
    nameEN: 'Clay Figurine',
    nameCN: '泥塑',
    shortDescEN:
      'Hand-shaped earth brought to life as playful figures, animals, and local characters.',
    shortDescCN: '以双手将泥土塑成生动人物、动物与地方形象的民间雕塑。',
    microMakeSuggestionEN: 'Pinch a tiny lucky figurine with guided clay at the booth.',
    microMakeSuggestionCN: '现场捏制一枚迷你吉祥泥人。',
    svgIconPath: '/assets/icons/craft-02.svg',
  },
  {
    id: 3,
    nameEN: 'Shadow Puppetry',
    nameCN: '皮影戏',
    shortDescEN:
      'Leather silhouettes dance behind a lit screen, turning light and shadow into theater.',
    shortDescCN: '皮革剪影在幕布后起舞，以光影演绎故事的戏剧艺术。',
    microMakeSuggestionEN: 'Move a sample puppet behind our mini screen.',
    microMakeSuggestionCN: '在迷你幕布后试操纵皮影人物。',
    svgIconPath: '/assets/icons/craft-03.svg',
  },
  {
    id: 4,
    nameEN: 'Wood Carving',
    nameCN: '木雕',
    shortDescEN:
      'Patient chisel work reveals grain, texture, and enduring forms from solid timber.',
    shortDescCN: '以凿刀在木头上刻出纹理与历久弥形的造型。',
    microMakeSuggestionEN: 'Rub a pre-carved charm and stamp your own mark.',
    microMakeSuggestionCN: '拓印一枚预雕木符并盖上自己的印记。',
    svgIconPath: '/assets/icons/craft-04.svg',
  },
  {
    id: 5,
    nameEN: 'Lacquerware',
    nameCN: '漆器',
    shortDescEN:
      'Layered natural lacquer builds deep color, gloss, and resilience over wood or bamboo.',
    shortDescCN: '天然大漆层层髹涂，在木竹胎上呈现深邃光泽与耐久之美。',
    microMakeSuggestionEN: 'Brush one lacquer layer on a coaster blank.',
    microMakeSuggestionCN: '为杯垫胎体刷上一层大漆体验。',
    svgIconPath: '/assets/icons/craft-05.svg',
  },
  {
    id: 6,
    nameEN: 'Bamboo Weaving',
    nameCN: '竹编',
    shortDescEN:
      'Split bamboo strips interlace into baskets, screens, and everyday objects of grace.',
    shortDescCN: '竹篾交错编织成篮、屏与日常雅致器物。',
    microMakeSuggestionEN: 'Weave a simple coaster pattern with bamboo strips.',
    microMakeSuggestionCN: '用竹篾编出简易杯垫纹样。',
    svgIconPath: '/assets/icons/craft-06.svg',
  },
  {
    id: 7,
    nameEN: 'Silk Embroidery',
    nameCN: '丝绸刺绣',
    shortDescEN:
      'Silk threads paint flowers, birds, and landscapes stitch by patient stitch.',
    shortDescCN: '丝线一针一线绣出花鸟山水，如绘画般细腻。',
    microMakeSuggestionEN: 'Try three basic stitches on a silk sampler.',
    microMakeSuggestionCN: '在绣样上体验三种基础针法。',
    svgIconPath: '/assets/icons/craft-07.svg',
  },
  {
    id: 8,
    nameEN: 'Blue-and-White Porcelain',
    nameCN: '青花瓷',
    shortDescEN:
      'Cobalt brushwork on white clay, fired into timeless blue-and-white elegance.',
    shortDescCN: '白瓷上以钴料绘纹，经窑火烧成经典青花雅韵。',
    microMakeSuggestionEN: 'Paint a cobalt motif on a bisque tile.',
    microMakeSuggestionCN: '在未烧瓷片上以钴料绘纹体验。',
    svgIconPath: '/assets/icons/craft-08.svg',
  },
  {
    id: 9,
    nameEN: 'Tie-Dye',
    nameCN: '扎染',
    shortDescEN:
      'Bound cloth meets dye in surprising bursts of pattern—no two pieces alike.',
    shortDescCN: '扎缚布料浸染，呈现独一无二的花纹爆发。',
    microMakeSuggestionEN: 'Fold and bind a small swatch for a mini dye reveal.',
    microMakeSuggestionCN: '折叠扎缚小布片，体验迷你染纹揭晓。',
    svgIconPath: '/assets/icons/craft-09.svg',
  },
  {
    id: 10,
    nameEN: 'Oil-Paper Umbrella',
    nameCN: '油纸伞',
    shortDescEN:
      'Bamboo ribs and oiled paper shelter rain while carrying painted poetry.',
    shortDescCN: '竹骨油纸，遮雨之余亦承载画意诗情。',
    microMakeSuggestionEN: 'Paint a petal on a mini umbrella panel.',
    microMakeSuggestionCN: '在迷你伞面绘上一瓣花叶。',
    svgIconPath: '/assets/icons/craft-10.svg',
  },
  {
    id: 11,
    nameEN: 'Chinese Knot',
    nameCN: '中国结',
    shortDescEN:
      'A single cord loops into knots of blessing, symmetry, and endless connection.',
    shortDescCN: '一根绳线盘绕成寓意吉祥、对称连绵的结艺。',
    microMakeSuggestionEN: 'Tie a basic auspicious knot with cord.',
    microMakeSuggestionCN: '用彩绳编一枚基础吉祥结。',
    svgIconPath: '/assets/icons/craft-11.svg',
  },
  {
    id: 12,
    nameEN: 'Fan Painting',
    nameCN: '扇面画',
    shortDescEN:
      'Ink and color unfold across a fan surface—a portable landscape in your hand.',
    shortDescCN: '水墨色彩在扇面展开，掌中一幅可携山水。',
    microMakeSuggestionEN: 'Brush one stroke on a paper fan leaf.',
    microMakeSuggestionCN: '在纸扇面上落一笔水墨体验。',
    svgIconPath: '/assets/icons/craft-12.svg',
  },
  {
    id: 13,
    nameEN: 'Seal Carving',
    nameCN: '篆刻',
    shortDescEN:
      'Stone meets knife in compact characters—your name pressed into red ink.',
    shortDescCN: '以刀刻石，方寸间镌刻姓名，钤印于朱红。',
    microMakeSuggestionEN: 'Stamp a pre-carved demo seal on rice paper.',
    microMakeSuggestionCN: '用示范印章在宣纸上钤印体验。',
    svgIconPath: '/assets/icons/craft-13.svg',
  },
  {
    id: 14,
    nameEN: 'Calligraphy',
    nameCN: '书法',
    shortDescEN:
      'Brush, ink, paper, and stone unite in flowing characters that breathe.',
    shortDescCN: '笔墨纸砚交融，行墨间字有呼吸。',
    microMakeSuggestionEN: 'Write one character with brush and ink.',
    microMakeSuggestionCN: '执笔蘸墨写一个字体验。',
    svgIconPath: '/assets/icons/craft-14.svg',
  },
  {
    id: 15,
    nameEN: 'Kite Making',
    nameCN: '风筝制作',
    shortDescEN:
      'Light frames and paper or silk take flight, carrying wishes on the wind.',
    shortDescCN: '轻骨架与纸绢迎风而起，捎带心愿上天。',
    microMakeSuggestionEN: 'Assemble a palm-sized kite and test it indoors.',
    microMakeSuggestionCN: '拼装掌上风筝并在室内试飞。',
    svgIconPath: '/assets/icons/craft-15.svg',
  },
  {
    id: 16,
    nameEN: 'Lantern Craft',
    nameCN: '花灯',
    shortDescEN:
      'Paper, silk, or bamboo frames glow with warmth at festivals and night markets.',
    shortDescCN: '纸绢竹骨扎成灯，节庆夜市里温暖发光。',
    microMakeSuggestionEN: 'Decorate a mini lantern frame with tissue.',
    microMakeSuggestionCN: '为迷你灯骨裱上一片彩纸。',
    svgIconPath: '/assets/icons/craft-16.svg',
  },
  {
    id: 17,
    nameEN: 'Tea Ceremony',
    nameCN: '茶艺',
    shortDescEN:
      'Water, leaf, and ritual pace turn a cup into quiet hospitality and presence.',
    shortDescCN: '水与茶、行茶之仪，将一杯化为静穆款待。',
    microMakeSuggestionEN: 'Whisk or pour a sample cup with guided steps.',
    microMakeSuggestionCN: '按步骤体验冲泡或点茶一杯样茶。',
    svgIconPath: '/assets/icons/craft-17.svg',
  },
  {
    id: 18,
    nameEN: 'Incense Making',
    nameCN: '制香',
    shortDescEN:
      'Herbs and resins blend into sticks or coils that scent space and memory.',
    shortDescCN: '香草树脂和合为线香盘香，氤氲空间与记忆。',
    microMakeSuggestionEN: 'Roll a small incense stick from blended powder.',
    microMakeSuggestionCN: '用香粉搓制一支迷你线香。',
    svgIconPath: '/assets/icons/craft-18.svg',
  },
  {
    id: 19,
    nameEN: 'Batik',
    nameCN: '蜡染',
    shortDescEN:
      'Hot wax resists dye, creating flowing lines and folk motifs on cloth.',
    shortDescCN: '热蜡防染，在布上留下流动线条与民间纹样。',
    microMakeSuggestionEN: 'Apply wax dots on a swatch, then dip-dye.',
    microMakeSuggestionCN: '在布样点蜡后浸染体验。',
    svgIconPath: '/assets/icons/craft-19.svg',
  },
  {
    id: 20,
    nameEN: 'Cloisonné',
    nameCN: '景泰蓝',
    shortDescEN:
      'Copper filigree cells hold enamel color, fired into jewel-like brilliance.',
    shortDescCN: '铜丝掐丝填珐琅，经窑烧呈宝石般光彩。',
    microMakeSuggestionEN: 'Fill one enamel cell on a demo piece.',
    microMakeSuggestionCN: '在示范胎上填一格珐琅体验。',
    svgIconPath: '/assets/icons/craft-20.svg',
  },
];

export const craftById = new Map(crafts.map((c) => [c.id, c]));
