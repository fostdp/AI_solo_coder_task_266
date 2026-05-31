const recipes = [
  {
    id: 1,
    name: '番茄炒蛋',
    description: '经典家常菜，简单美味',
    image: 'tomato-egg',
    difficulty: '简单',
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: '鸡蛋', quantity: 150, unit: 'g' },
      { name: '番茄', quantity: 200, unit: 'g' }
    ],
    steps: [
      '鸡蛋打散，加少许盐调味',
      '番茄切块备用',
      '热锅下油，倒入鸡蛋炒至凝固盛出',
      '锅中再加少许油，放入番茄翻炒出汁',
      '倒入炒好的鸡蛋，加盐调味，翻炒均匀即可'
    ],
    tags: ['家常菜', '快手菜', '下饭菜'],
    videoUrl: 'https://www.bilibili.com/video/BV1xx411c7mZ',
    allergens: ['鸡蛋']
  },
  {
    id: 2,
    name: '青椒土豆丝',
    description: '清爽可口的素菜',
    image: 'potato-green-pepper',
    difficulty: '简单',
    cookTime: 20,
    servings: 2,
    ingredients: [
      { name: '土豆', quantity: 300, unit: 'g' },
      { name: '青椒', quantity: 100, unit: 'g' }
    ],
    steps: [
      '土豆去皮切丝，用清水浸泡去淀粉',
      '青椒切丝备用',
      '土豆丝沥干水分',
      '热锅下油，放入土豆丝快速翻炒',
      '加入青椒丝继续翻炒',
      '加盐调味，翻炒均匀即可出锅'
    ],
    tags: ['家常菜', '素菜', '快手菜'],
    videoUrl: 'https://www.bilibili.com/video/BV1Vt411Y7QK',
    allergens: []
  },
  {
    id: 3,
    name: '宫保鸡丁',
    description: '经典川菜，香辣可口',
    image: 'kung-pao-chicken',
    difficulty: '中等',
    cookTime: 30,
    servings: 3,
    ingredients: [
      { name: '鸡肉', quantity: 300, unit: 'g' },
      { name: '青椒', quantity: 100, unit: 'g' },
      { name: '胡萝卜', quantity: 100, unit: 'g' },
      { name: '花生', quantity: 50, unit: 'g' }
    ],
    steps: [
      '鸡肉切丁，加料酒、生抽腌制15分钟',
      '青椒、胡萝卜切丁备用',
      '调制酱汁：生抽、醋、糖、淀粉、水混合',
      '热锅下油，放入鸡丁炒至变色盛出',
      '锅中留底油，放入胡萝卜丁翻炒',
      '加入青椒丁和鸡丁，倒入酱汁翻炒均匀',
      '出锅前加入花生米即可'
    ],
    tags: ['川菜', '下饭菜', '经典'],
    videoUrl: 'https://www.bilibili.com/video/BV17x411m7QV',
    allergens: ['花生']
  },
  {
    id: 4,
    name: '红烧豆腐',
    description: '软嫩入味的豆腐料理',
    image: 'braised-tofu',
    difficulty: '简单',
    cookTime: 25,
    servings: 2,
    ingredients: [
      { name: '豆腐', quantity: 400, unit: 'g' },
      { name: '青椒', quantity: 50, unit: 'g' },
      { name: '木耳', quantity: 30, unit: 'g' }
    ],
    steps: [
      '豆腐切块，用开水焯一下沥干',
      '青椒切块，木耳泡发撕小朵',
      '调制酱汁：生抽、蚝油、淀粉、水混合',
      '热锅下油，放入豆腐煎至两面金黄',
      '加入木耳和青椒翻炒',
      '倒入酱汁，大火收汁即可'
    ],
    tags: ['家常菜', '素菜', '下饭菜'],
    videoUrl: 'https://www.bilibili.com/video/BV1KJ411p7sL',
    allergens: ['大豆']
  },
  {
    id: 5,
    name: '鱼香肉丝',
    description: '酸甜咸香的经典川菜',
    image: 'fish-flavored-pork',
    difficulty: '中等',
    cookTime: 30,
    servings: 3,
    ingredients: [
      { name: '猪肉', quantity: 250, unit: 'g' },
      { name: '胡萝卜', quantity: 100, unit: 'g' },
      { name: '木耳', quantity: 50, unit: 'g' },
      { name: '青椒', quantity: 50, unit: 'g' }
    ],
    steps: [
      '猪肉切丝，加料酒、生抽腌制15分钟',
      '胡萝卜、青椒切丝，木耳泡发切丝',
      '调制鱼香汁：生抽、醋、糖、豆瓣酱、淀粉、水混合',
      '热锅下油，放入肉丝炒至变色盛出',
      '锅中留底油，放入蔬菜丝翻炒',
      '加入肉丝和鱼香汁，翻炒均匀即可'
    ],
    tags: ['川菜', '下饭菜', '经典'],
    videoUrl: 'https://www.bilibili.com/video/BV1Wx411c7ZK',
    allergens: []
  },
  {
    id: 6,
    name: '清炒时蔬',
    description: '简单健康的绿叶菜',
    image: 'stir-fried-greens',
    difficulty: '简单',
    cookTime: 10,
    servings: 2,
    ingredients: [
      { name: '青菜', quantity: 300, unit: 'g' }
    ],
    steps: [
      '青菜洗净沥干',
      '大蒜切末备用',
      '热锅下油，放入蒜末爆香',
      '加入青菜快速翻炒',
      '加盐调味，翻炒至青菜变软即可'
    ],
    tags: ['素菜', '健康', '快手菜'],
    videoUrl: 'https://www.bilibili.com/video/BV1Mt411Y7QK',
    allergens: []
  },
  {
    id: 7,
    name: '木须肉',
    description: '营养丰富的传统名菜',
    image: 'moo-shu-pork',
    difficulty: '中等',
    cookTime: 25,
    servings: 3,
    ingredients: [
      { name: '猪肉', quantity: 200, unit: 'g' },
      { name: '鸡蛋', quantity: 100, unit: 'g' },
      { name: '木耳', quantity: 50, unit: 'g' },
      { name: '黄瓜', quantity: 100, unit: 'g' }
    ],
    steps: [
      '猪肉切片，加料酒、生抽腌制',
      '鸡蛋打散炒熟盛出',
      '木耳泡发撕小朵，黄瓜切片',
      '热锅下油，放入肉片炒至变色',
      '加入木耳和黄瓜翻炒',
      '倒入炒好的鸡蛋，加盐调味翻炒均匀'
    ],
    tags: ['家常菜', '营养', '经典'],
    videoUrl: 'https://www.bilibili.com/video/BV1xx411c7mY',
    allergens: ['鸡蛋']
  },
  {
    id: 8,
    name: '番茄牛肉',
    description: '浓郁鲜香的牛肉料理',
    image: 'tomato-beef',
    difficulty: '困难',
    cookTime: 60,
    servings: 4,
    ingredients: [
      { name: '牛肉', quantity: 400, unit: 'g' },
      { name: '番茄', quantity: 300, unit: 'g' },
      { name: '洋葱', quantity: 100, unit: 'g' }
    ],
    steps: [
      '牛肉切块，用开水焯水去血沫',
      '番茄切块，洋葱切丁',
      '热锅下油，放入洋葱炒香',
      '加入牛肉翻炒，加料酒、生抽',
      '加入番茄翻炒出汁',
      '加水没过食材，大火烧开转小火炖45分钟',
      '加盐调味，大火收汁即可'
    ],
    tags: ['硬菜', '下饭菜', '营养'],
    videoUrl: 'https://www.bilibili.com/video/BV17x411m7QY',
    allergens: []
  },
  {
    id: 9,
    name: '韭菜炒鸡蛋',
    description: '香气扑鼻的家常菜',
    image: 'chive-egg',
    difficulty: '简单',
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: '韭菜', quantity: 200, unit: 'g' },
      { name: '鸡蛋', quantity: 150, unit: 'g' }
    ],
    steps: [
      '韭菜洗净切段',
      '鸡蛋打散加少许盐',
      '热锅下油，倒入鸡蛋炒至凝固盛出',
      '锅中再加少许油，放入韭菜快速翻炒',
      '倒入炒好的鸡蛋，加盐调味翻炒均匀'
    ],
    tags: ['家常菜', '快手菜', '下饭菜'],
    videoUrl: 'https://www.bilibili.com/video/BV1Vt411Y7QL',
    allergens: ['鸡蛋']
  },
  {
    id: 10,
    name: '香菇炖鸡',
    description: '鲜美滋补的汤品',
    image: 'mushroom-chicken',
    difficulty: '中等',
    cookTime: 50,
    servings: 4,
    ingredients: [
      { name: '鸡肉', quantity: 500, unit: 'g' },
      { name: '香菇', quantity: 100, unit: 'g' },
      { name: '胡萝卜', quantity: 150, unit: 'g' }
    ],
    steps: [
      '鸡肉切块焯水去血沫',
      '香菇泡发切半，胡萝卜切块',
      '将所有食材放入炖锅',
      '加入姜片、料酒和足量清水',
      '大火烧开转小火炖40分钟',
      '加盐调味即可'
    ],
    tags: ['汤品', '滋补', '营养'],
    videoUrl: 'https://www.bilibili.com/video/BV1KJ411p7sM',
    allergens: []
  },
  {
    id: 11,
    name: '炒豆芽',
    description: '清爽脆嫩的素菜',
    image: 'stir-fried-bean-sprouts',
    difficulty: '简单',
    cookTime: 10,
    servings: 2,
    ingredients: [
      { name: '豆芽', quantity: 300, unit: 'g' },
      { name: '青椒', quantity: 50, unit: 'g' }
    ],
    steps: [
      '豆芽洗净沥干',
      '青椒切丝备用',
      '热锅下油，放入豆芽快速翻炒',
      '加入青椒丝继续翻炒',
      '加盐调味，翻炒至豆芽变软即可'
    ],
    tags: ['素菜', '快手菜', '清爽'],
    videoUrl: 'https://www.bilibili.com/video/BV1Wx411c7ZM',
    allergens: ['大豆']
  },
  {
    id: 12,
    name: '虾仁滑蛋',
    description: '嫩滑鲜美的鸡蛋料理',
    image: 'shrimp-egg',
    difficulty: '简单',
    cookTime: 15,
    servings: 2,
    ingredients: [
      { name: '虾', quantity: 150, unit: 'g' },
      { name: '鸡蛋', quantity: 150, unit: 'g' }
    ],
    steps: [
      '虾仁去壳去虾线，加料酒、盐腌制10分钟',
      '鸡蛋打散加少许盐',
      '热锅下油，放入虾仁炒至变色',
      '倒入鸡蛋液，小火慢慢翻炒',
      '鸡蛋凝固即可出锅'
    ],
    tags: ['家常菜', '快手菜', '海鲜'],
    videoUrl: 'https://www.bilibili.com/video/BV1xx411c7mW',
    allergens: ['鸡蛋', '甲壳类']
  },
  {
    id: 13,
    name: '清蒸鱼',
    description: '鲜嫩多汁的蒸鱼',
    image: 'steamed-fish',
    difficulty: '中等',
    cookTime: 25,
    servings: 3,
    ingredients: [
      { name: '鱼', quantity: 500, unit: 'g' }
    ],
    steps: [
      '鱼处理干净，两面划刀',
      '鱼身抹盐，加姜片、葱段腌制10分钟',
      '水开后放入鱼，大火蒸8-10分钟',
      '倒掉蒸出的水，去掉葱姜',
      '加入蒸鱼豉油，撒上葱花',
      '热油淋在鱼身上即可'
    ],
    tags: ['海鲜', '清蒸', '清淡'],
    videoUrl: 'https://www.bilibili.com/video/BV17x411m7QW',
    allergens: ['鱼类']
  }
];

module.exports = recipes;
