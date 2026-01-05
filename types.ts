
export enum AgeGroup {
  Young = '20-35岁 (蓄能期)',
  Middle = '35-50岁 (压力期)',
  Senior = '50岁+ (维护期)',
  All = '通用'
}

export enum Category {
  Vigor = '精力与体力',
  HairSkin = '毛发与皮肤',
  Prostate = '泌尿系统',
  Kidney = '补肾固本',
  Mental = '情绪与睡眠',
  Metabolism = '代谢与三高'
}

export interface Ingredient {
  id: string;
  name: string;
  property: string; // 药性
  function: string; // 功能
  shopUrl: string;
}

export interface Solution {
  type: '食补' | '锻炼' | '穴位' | '习惯';
  title: string;
  content: string;
  recipe?: {
    ingredients: { ingredientId: string; amount: string }[];
    method: string;
  };
}

export interface HealthIssue {
  id: string;
  title: string;
  category: Category;
  ageGroup: AgeGroup;
  description: string; // 通俗解释
  symptoms: string[];
  solutions: Solution[];
}

export interface HealthData {
  categories: Category[];
  ingredients: Record<string, Ingredient>;
  issues: HealthIssue[];
}
