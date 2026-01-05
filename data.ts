
import { AgeGroup, Category, HealthData } from './types';

export const HEALTH_DATA: HealthData = {
  categories: Object.values(Category),
  ingredients: {
    'gouqi': {
      id: 'gouqi',
      name: '枸杞',
      property: '甘，平。归肝、肾经。',
      function: '滋补肝肾，益精明目。用于虚劳精亏，腰膝酸痛，眩晕耳鸣，内热消渴，血虚萎黄，目昏不明。',
      shopUrl: 'https://search.jd.com/Search?keyword=宁夏特级枸杞'
    },
    'renshen': {
      id: 'renshen',
      name: '人参',
      property: '甘、微苦，微温。归脾、肺、心、肾经。',
      function: '大补元气，复脉固脱，补脾益肺，生津养血，安神益智。',
      shopUrl: 'https://search.jd.com/Search?keyword=长白山人参'
    },
    'sangjisheng': {
      id: 'sangjisheng',
      name: '桑寄生',
      property: '苦、甘，平。归肝、肾经。',
      function: '祛风湿，补肝肾，强筋骨，安胎元。',
      shopUrl: 'https://search.jd.com/Search?keyword=桑寄生'
    },
    'shanyao': {
      id: 'shanyao',
      name: '山药',
      property: '甘，平。归脾、肺、肾经。',
      function: '补脾养胃，生津益肺，补肾涩精。',
      shopUrl: 'https://search.jd.com/Search?keyword=铁棍山药'
    },
    'heizhima': {
      id: 'heizhima',
      name: '黑芝麻',
      property: '甘，平。归肝、脾、肾经。',
      function: '补肝肾，益精血，润肠燥。用于头晕眼花，耳鸣耳聋，须发早白，病后脱发，肠燥便秘。',
      shopUrl: 'https://search.jd.com/Search?keyword=九蒸九晒黑芝麻丸'
    },
    'huangjing': {
      id: 'huangjing',
      name: '黄精',
      property: '甘，平。归脾、肺、肾经。',
      function: '补气养阴，健脾，润肺，益肾。',
      shopUrl: 'https://search.jd.com/Search?keyword=九华山黄精'
    },
    'baihe': {
      id: 'baihe',
      name: '百合',
      property: '甘，微寒。归心、肺经。',
      function: '养阴润肺，清心安神。用于阴虚久咳，失眠多梦，精神恍惚。',
      shopUrl: 'https://search.jd.com/Search?keyword=兰州百合干'
    },
    'lianzi': {
      id: 'lianzi',
      name: '莲子',
      property: '甘、涩，平。归脾、肾、心经。',
      function: '补脾止泻，止带，益肾涩精，养心安神。',
      shopUrl: 'https://search.jd.com/Search?keyword=建宁通心白莲'
    },
    'shanzha': {
      id: 'shanzha',
      name: '山楂',
      property: '酸、甘，微温。归脾、胃、肝经。',
      function: '消食健胃，行气散瘀，化浊降脂。用于肉食积滞，脘腹胀满，泻痢腹痛，高脂血症。',
      shopUrl: 'https://search.jd.com/Search?keyword=无核山楂干'
    },
    'yumixu': {
      id: 'yumixu',
      name: '玉米须',
      property: '甘，平。归膀胱、肝、胆经。',
      function: '利尿消肿，平肝利胆。用于水肿，小便淋沥，黄疸，胆囊炎，高血压，糖尿病。',
      shopUrl: 'https://search.jd.com/Search?keyword=有机玉米须茶'
    },
    'juemingzi': {
      id: 'juemingzi',
      name: '决明子',
      property: '甘、苦、咸，微寒。归肝、大肠经。',
      function: '清热明目，润肠通便。用于目赤涩痛，羞明多泪，头痛眩晕，目暗不明，大便秘结。',
      shopUrl: 'https://search.jd.com/Search?keyword=熟决明子'
    }
  },
  issues: [
    {
      id: 'issue-1',
      title: '精力不足与亚健康',
      category: Category.Vigor,
      ageGroup: AgeGroup.Young,
      description: '感觉身体像没油的灯，早起依然疲惫，工作半天就想睡觉。这通常是因为长期熬夜、久坐导致的元气损耗。',
      symptoms: ['早起疲倦', '注意力不集中', '体力下降', '容易感冒'],
      solutions: [
        {
          type: '食补',
          title: '人参黄精茶',
          content: '通过补气药物快速回升身体基础能量。',
          recipe: {
            ingredients: [
              { ingredientId: 'renshen', amount: '3g' },
              { ingredientId: 'huangjing', amount: '5g' },
              { ingredientId: 'gouqi', amount: '3g' }
            ],
            method: '将材料放入壶中，加入开水闷泡15分钟，可反复冲泡至味淡。'
          }
        },
        {
          type: '锻炼',
          title: '八段锦之“攒拳怒目增气力”',
          content: '每日早晨进行5-10分钟八段锦练习，重点在于调动腰腹力量，激活全身气血循环。'
        }
      ]
    },
    {
      id: 'issue-2',
      title: '脱发与胡须早白',
      category: Category.HairSkin,
      ageGroup: AgeGroup.Middle,
      description: '中医认为“发为血之余”，脱发往往反映了肝肾亏虚及血流循环不畅。中年压力大会加速这一过程。',
      symptoms: ['发际线后移', '头顶稀疏', '白发增多', '头皮油腻'],
      solutions: [
        {
          type: '食补',
          title: '桑葚黑米芝麻糊',
          content: '以黑色入肾，补益肾精，从根源滋养毛囊。',
          recipe: {
            ingredients: [
              { ingredientId: 'heizhima', amount: '30g' },
              { ingredientId: 'shanyao', amount: '20g' }
            ],
            method: '黑芝麻炒香磨粉，山药蒸熟压泥，加入适量黑米粥搅拌食用。'
          }
        },
        {
          type: '习惯',
          title: '指腹梳头法',
          content: '早晚用十指指腹由前额向后脑勺梳理，每次100下，促进头皮血液循环。'
        }
      ]
    },
    {
      id: 'issue-3',
      title: '前列腺肥大与尿频',
      category: Category.Prostate,
      ageGroup: AgeGroup.Senior,
      description: '随着年龄增长，雄激素水平变化导致前列腺体积增大，压迫尿道，出现排尿困难或频繁起夜。',
      symptoms: ['夜尿增多（每晚3次以上）', '排尿等待', '尿流细弱', '尿不尽感'],
      solutions: [
        {
          type: '穴位',
          title: '点揉关元穴',
          content: '关元穴位于脐下三寸。每日睡前用大拇指按揉3-5分钟，有温阳补肾、化气行水之效。'
        },
        {
          type: '食补',
          title: '桑寄生杜仲汤',
          content: '强筋骨，利水湿，缓解因肾虚引起的前列腺不适。',
          recipe: {
            ingredients: [
              { ingredientId: 'sangjisheng', amount: '15g' },
              { ingredientId: 'gouqi', amount: '10g' }
            ],
            method: '水煎代茶饮，连服一周观察效果。'
          }
        }
      ]
    },
    {
      id: 'issue-4',
      title: '腰膝酸软与腰肌劳损',
      category: Category.Kidney,
      ageGroup: AgeGroup.Middle,
      description: '肾主骨生髓，腰为肾之府。长期久坐和重体力劳动后出现的腰酸，本质是肾气无法濡养腰脊。',
      symptoms: ['久坐后起立困难', '膝盖发凉', '腰部隐隐作痛'],
      solutions: [
        {
          type: '锻炼',
          title: '深蹲练习',
          content: '每日3组，每组15次。注意背部挺直，重心在脚后跟。强壮的股四头肌能显著减轻腰部负担。'
        },
        {
          type: '食补',
          title: '山药枸杞排骨汤',
          content: '平补阴阳，适合作为日常家庭晚餐食用。',
          recipe: {
            ingredients: [
              { ingredientId: 'shanyao', amount: '100g' },
              { ingredientId: 'gouqi', amount: '20g' }
            ],
            method: '排骨焯水，与山药同炖1小时，起锅前5分钟放入枸杞。'
          }
        }
      ]
    },
    {
      id: 'issue-5',
      title: '压力性失眠与情绪焦虑',
      category: Category.Mental,
      ageGroup: AgeGroup.All,
      description: '现代男性职场压力大，入睡困难、多梦易醒是常态。这多由心火旺盛、心肾不交引起，需要清心火、安神魂。',
      symptoms: ['入睡时间超过30分钟', '易惊醒', '早醒', '烦躁易怒'],
      solutions: [
        {
          type: '食补',
          title: '百合莲子安神粥',
          content: '清心除烦，宁心安神。百合润肺清心，莲子补脾止泻、养心益肾。',
          recipe: {
            ingredients: [
              { ingredientId: 'baihe', amount: '20g' },
              { ingredientId: 'lianzi', amount: '20g' },
              { ingredientId: 'shanyao', amount: '30g' }
            ],
            method: '莲子去心，百合浸泡，与粳米、山药同煮成粥。晚餐食用效果更佳。'
          }
        },
        {
          type: '习惯',
          title: '腹式呼吸法',
          content: '睡前平躺，深吸气使腹部隆起，深呼气使腹部凹陷。每次吸气4秒，呼气8秒。重复10-15分钟。'
        }
      ]
    },
    {
      id: 'issue-6',
      title: '代谢紊乱与“三高”前期',
      category: Category.Metabolism,
      ageGroup: AgeGroup.Middle,
      description: '由于应酬多、饮食油腻，男性极易出现血脂高、血糖偏高及腹部肥胖。中医将其归为“浊气”淤积。',
      symptoms: ['将军肚（腹部肥胖）', '饭后易困', '口苦口粘', '头晕头重'],
      solutions: [
        {
          type: '食补',
          title: '山楂玉米须茶',
          content: '化浊降脂，利尿平肝。山楂能消肉食积滞、行气散瘀，玉米须利尿平肝。',
          recipe: {
            ingredients: [
              { ingredientId: 'shanzha', amount: '10g' },
              { ingredientId: 'yumixu', amount: '5g' },
              { ingredientId: 'juemingzi', amount: '5g' }
            ],
            method: '决明子略炒，与山楂、玉米须一同放入杯中，沸水冲泡20分钟，代茶频饮。'
          }
        },
        {
          type: '锻炼',
          title: '快走/慢跑结合',
          content: '每日坚持30分钟以上的有氧运动。运动时心率维持在（170-年龄）左右。能有效代谢多余脂肪，改善胰岛素敏感性。'
        }
      ]
    }
  ]
};
