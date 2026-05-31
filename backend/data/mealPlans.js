const mealPlans = [
  {
    id: 1,
    name: '健康减脂计划',
    description: '低热量高蛋白，适合想要减脂的人群',
    targetCalories: 1500,
    plan: {
      周一: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 2, name: '青椒土豆丝', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      },
      周二: {
        breakfast: { recipeId: 9, name: '韭菜炒鸡蛋', servings: 1 },
        lunch: { recipeId: 4, name: '红烧豆腐', servings: 1 },
        dinner: { recipeId: 11, name: '炒豆芽', servings: 1 }
      },
      周三: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 5, name: '鱼香肉丝', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      },
      周四: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 7, name: '木须肉', servings: 1 },
        dinner: { recipeId: 2, name: '青椒土豆丝', servings: 1 }
      },
      周五: {
        breakfast: { recipeId: 9, name: '韭菜炒鸡蛋', servings: 1 },
        lunch: { recipeId: 11, name: '炒豆芽', servings: 1 },
        dinner: { recipeId: 4, name: '红烧豆腐', servings: 1 }
      },
      周六: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 3, name: '宫保鸡丁', servings: 1 },
        dinner: { recipeId: 10, name: '香菇炖鸡', servings: 1 }
      },
      周日: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 8, name: '番茄牛肉', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      }
    }
  },
  {
    id: 2,
    name: '高蛋白增肌计划',
    description: '高蛋白质摄入，适合健身增肌人群',
    targetCalories: 2200,
    plan: {
      周一: {
        breakfast: { recipeId: 7, name: '木须肉', servings: 1 },
        lunch: { recipeId: 3, name: '宫保鸡丁', servings: 1 },
        dinner: { recipeId: 8, name: '番茄牛肉', servings: 1 }
      },
      周二: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 10, name: '香菇炖鸡', servings: 1 },
        dinner: { recipeId: 7, name: '木须肉', servings: 1 }
      },
      周三: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 8, name: '番茄牛肉', servings: 1 },
        dinner: { recipeId: 12, name: '虾仁滑蛋', servings: 1 }
      },
      周四: {
        breakfast: { recipeId: 9, name: '韭菜炒鸡蛋', servings: 1 },
        lunch: { recipeId: 3, name: '宫保鸡丁', servings: 1 },
        dinner: { recipeId: 10, name: '香菇炖鸡', servings: 1 }
      },
      周五: {
        breakfast: { recipeId: 7, name: '木须肉', servings: 1 },
        lunch: { recipeId: 8, name: '番茄牛肉', servings: 1 },
        dinner: { recipeId: 3, name: '宫保鸡丁', servings: 1 }
      },
      周六: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 10, name: '香菇炖鸡', servings: 1 },
        dinner: { recipeId: 7, name: '木须肉', servings: 1 }
      },
      周日: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 8, name: '番茄牛肉', servings: 1 },
        dinner: { recipeId: 12, name: '虾仁滑蛋', servings: 1 }
      }
    }
  },
  {
    id: 3,
    name: '素食健康计划',
    description: '纯素饮食，适合素食主义者',
    targetCalories: 1800,
    plan: {
      周一: {
        breakfast: { recipeId: 2, name: '青椒土豆丝', servings: 1 },
        lunch: { recipeId: 4, name: '红烧豆腐', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      },
      周二: {
        breakfast: { recipeId: 11, name: '炒豆芽', servings: 1 },
        lunch: { recipeId: 2, name: '青椒土豆丝', servings: 1 },
        dinner: { recipeId: 4, name: '红烧豆腐', servings: 1 }
      },
      周三: {
        breakfast: { recipeId: 6, name: '清炒时蔬', servings: 1 },
        lunch: { recipeId: 11, name: '炒豆芽', servings: 1 },
        dinner: { recipeId: 2, name: '青椒土豆丝', servings: 1 }
      },
      周四: {
        breakfast: { recipeId: 4, name: '红烧豆腐', servings: 1 },
        lunch: { recipeId: 6, name: '清炒时蔬', servings: 1 },
        dinner: { recipeId: 11, name: '炒豆芽', servings: 1 }
      },
      周五: {
        breakfast: { recipeId: 2, name: '青椒土豆丝', servings: 1 },
        lunch: { recipeId: 4, name: '红烧豆腐', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      },
      周六: {
        breakfast: { recipeId: 11, name: '炒豆芽', servings: 1 },
        lunch: { recipeId: 2, name: '青椒土豆丝', servings: 1 },
        dinner: { recipeId: 4, name: '红烧豆腐', servings: 1 }
      },
      周日: {
        breakfast: { recipeId: 6, name: '清炒时蔬', servings: 1 },
        lunch: { recipeId: 11, name: '炒豆芽', servings: 1 },
        dinner: { recipeId: 2, name: '青椒土豆丝', servings: 1 }
      }
    }
  },
  {
    id: 4,
    name: '家庭日常计划',
    description: '均衡营养，适合全家人食用',
    targetCalories: 2000,
    plan: {
      周一: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 3, name: '宫保鸡丁', servings: 1 },
        dinner: { recipeId: 2, name: '青椒土豆丝', servings: 1 }
      },
      周二: {
        breakfast: { recipeId: 9, name: '韭菜炒鸡蛋', servings: 1 },
        lunch: { recipeId: 5, name: '鱼香肉丝', servings: 1 },
        dinner: { recipeId: 4, name: '红烧豆腐', servings: 1 }
      },
      周三: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 7, name: '木须肉', servings: 1 },
        dinner: { recipeId: 6, name: '清炒时蔬', servings: 1 }
      },
      周四: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 10, name: '香菇炖鸡', servings: 1 },
        dinner: { recipeId: 11, name: '炒豆芽', servings: 1 }
      },
      周五: {
        breakfast: { recipeId: 9, name: '韭菜炒鸡蛋', servings: 1 },
        lunch: { recipeId: 8, name: '番茄牛肉', servings: 1 },
        dinner: { recipeId: 2, name: '青椒土豆丝', servings: 1 }
      },
      周六: {
        breakfast: { recipeId: 12, name: '虾仁滑蛋', servings: 1 },
        lunch: { recipeId: 3, name: '宫保鸡丁', servings: 1 },
        dinner: { recipeId: 7, name: '木须肉', servings: 1 }
      },
      周日: {
        breakfast: { recipeId: 1, name: '番茄炒蛋', servings: 1 },
        lunch: { recipeId: 10, name: '香菇炖鸡', servings: 1 },
        dinner: { recipeId: 4, name: '红烧豆腐', servings: 1 }
      }
    }
  }
];

module.exports = mealPlans;
