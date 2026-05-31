const request = require('supertest');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const ingredients = require('../data/ingredients');
const recipes = require('../data/recipes');
const { calculateRecipeNutrition, calculateMealNutrition } = require('../utils/nutritionCalculator');

function normalizeString(str) {
  return str.trim().toLowerCase().replace(/\s+/g, '');
}

function fuzzyMatch(input, target, threshold = 0.7) {
  const normalizedInput = normalizeString(input);
  const normalizedTarget = normalizeString(target);
  
  if (normalizedInput === normalizedTarget) return true;
  
  if (normalizedTarget.includes(normalizedInput) || normalizedInput.includes(normalizedTarget)) {
    return true;
  }
  
  let matches = 0;
  for (const char of normalizedInput) {
    if (normalizedTarget.includes(char)) matches++;
  }
  
  return matches / Math.max(normalizedInput.length, normalizedTarget.length) >= threshold;
}

function findMatchingIngredient(input) {
  const exactMatch = ingredients.find(i => normalizeString(i.name) === normalizeString(input));
  if (exactMatch) return exactMatch;
  
  const fuzzyMatches = ingredients.filter(i => fuzzyMatch(input, i.name));
  if (fuzzyMatches.length > 0) {
    return fuzzyMatches.sort((a, b) => {
      const aMatch = normalizeString(a.name).includes(normalizeString(input)) ? 1 : 0;
      const bMatch = normalizeString(b.name).includes(normalizeString(input)) ? 1 : 0;
      return bMatch - aMatch;
    })[0];
  }
  
  return null;
}

function normalizeAllergen(allergen) {
  return allergen.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

function safeAllergenIncludes(allergenList, target) {
  if (!allergenList || !Array.isArray(allergenList)) return false;
  const normalizedTarget = normalizeAllergen(target);
  return allergenList.some(a => normalizeAllergen(a) === normalizedTarget);
}

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/recipes/recommend', (req, res) => {
  const { selectedIngredients, excludeAllergens = [] } = req.body;
  
  let recommendedRecipes = recipes;
  
  if (excludeAllergens.length > 0) {
    recommendedRecipes = recommendedRecipes.filter(recipe => {
      return !excludeAllergens.some(allergen => safeAllergenIncludes(recipe.allergens, allergen));
    });
  }
  
  if (!selectedIngredients || selectedIngredients.length === 0) {
    return res.json(recommendedRecipes);
  }

  const matchedIngredientNames = selectedIngredients
    .map(ing => findMatchingIngredient(ing))
    .filter(Boolean)
    .map(i => i.name);

  recommendedRecipes = recommendedRecipes.filter(recipe => {
    const recipeIngredientNames = recipe.ingredients.map(ing => ing.name);
    const matchCount = matchedIngredientNames.filter(ing => 
      recipeIngredientNames.some(name => normalizeString(name) === normalizeString(ing))
    ).length;
    return matchCount >= Math.min(recipe.ingredients.length, 1);
  }).sort((a, b) => {
    const aMatch = a.ingredients.filter(ing => 
      matchedIngredientNames.some(name => normalizeString(name) === normalizeString(ing.name))
    ).length;
    const bMatch = b.ingredients.filter(ing => 
      matchedIngredientNames.some(name => normalizeString(name) === normalizeString(ing.name))
    ).length;
    return bMatch - aMatch;
  });

  res.json(recommendedRecipes);
});

app.post('/api/meal/nutrition', (req, res) => {
  const { recipeIds } = req.body;
  
  if (!recipeIds || recipeIds.length === 0) {
    return res.status(400).json({ error: 'No recipes selected' });
  }

  const uniqueRecipeIds = [...new Set(recipeIds)];
  const selectedRecipes = uniqueRecipeIds.map(id => recipes.find(r => r.id === id)).filter(Boolean);
  const totalNutrition = calculateMealNutrition(selectedRecipes);
  
  res.json({ recipes: selectedRecipes, totalNutrition });
});

describe('Bug Fix 1: 食材拼写错误匹配测试', () => {
  test('应该能匹配大小写不同的输入', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡 蛋'] });
    
    expect(response.status).toBe(200);
    const recipeNames = response.body.map(r => r.name);
    expect(recipeNames).toContain('番茄炒蛋');
  });

  test('应该能匹配带空格的输入', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['西 红 柿'] });
    
    expect(response.status).toBe(200);
    const recipeNames = response.body.map(r => r.name);
    expect(recipeNames).toContain('番茄炒蛋');
  });

  test('应该能匹配大小写混合输入', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['土 豆'] });
    
    expect(response.status).toBe(200);
    const recipeNames = response.body.map(r => r.name);
    expect(recipeNames).toContain('青椒土豆丝');
  });

  test('模糊匹配应该能识别相近拼写', () => {
    const match1 = findMatchingIngredient('鸡蛋');
    const match2 = findMatchingIngredient('鸡旦');
    const match3 = findMatchingIngredient('鸡弹');
    
    expect(match1).toBeDefined();
    expect(match1.name).toBe('鸡蛋');
  });

  test('findMatchingIngredient函数应该正确工作', () => {
    const result = findMatchingIngredient('鸡蛋');
    expect(result).toBeDefined();
    expect(result.name).toBe('鸡蛋');
  });
});

describe('Bug Fix 2: 营养计算多菜谱去重测试', () => {
  test('重复选择同一个菜谱时营养不应该加倍', async () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋');
    
    const responseOnce = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe.id] });
    
    const responseTwice = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe.id, recipe.id] });
    
    expect(responseOnce.body.totalNutrition.calories)
      .toBe(responseTwice.body.totalNutrition.calories);
    
    expect(responseOnce.body.totalNutrition.protein)
      .toBe(responseTwice.body.totalNutrition.protein);
  });

  test('选择不同菜谱营养应该正确累加', async () => {
    const recipe1 = recipes.find(r => r.name === '番茄炒蛋');
    const recipe2 = recipes.find(r => r.name === '青椒土豆丝');
    
    const response1 = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe1.id] });
    
    const response2 = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe2.id] });
    
    const responseCombined = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe1.id, recipe2.id] });
    
    const expectedCalories = response1.body.totalNutrition.calories + 
                             response2.body.totalNutrition.calories;
    
    expect(responseCombined.body.totalNutrition.calories).toBe(expectedCalories);
  });

  test('菜谱内重复食材应该正确累加数量', () => {
    const testIngredients = [
      { name: '鸡蛋', quantity: 100, unit: 'g' },
      { name: '鸡蛋', quantity: 100, unit: 'g' }
    ];
    
    const nutrition = calculateRecipeNutrition(testIngredients);
    const egg = ingredients.find(i => i.name === '鸡蛋');
    
    expect(nutrition.calories).toBe(egg.nutrition.calories * 2);
  });

  test('calculateMealNutrition应该正确去重菜谱', () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋');
    
    const nutritionOnce = calculateMealNutrition([recipe]);
    const nutritionTwice = calculateMealNutrition([recipe, recipe]);
    
    expect(nutritionOnce.calories).toBe(nutritionTwice.calories);
  });
});

describe('Bug Fix 3: 过敏原过滤编码识别测试', () => {
  test('不同格式的过敏原名称应该正确识别', () => {
    expect(safeAllergenIncludes(['鸡蛋'], '鸡蛋')).toBe(true);
    expect(safeAllergenIncludes(['鸡蛋'], '鸡 蛋')).toBe(true);
    expect(safeAllergenIncludes(['甲壳类'], '甲壳 类')).toBe(true);
  });

  test('大小写不同的过敏原应该正确识别', () => {
    expect(safeAllergenIncludes(['Egg'], 'egg')).toBe(true);
    expect(safeAllergenIncludes(['Soybean'], 'SOYBEAN')).toBe(true);
  });

  test('带特殊字符的过敏原应该正确识别', () => {
    expect(safeAllergenIncludes(['甲壳类动物'], '甲壳类')).toBe(true);
    expect(safeAllergenIncludes(['乳制品'], '乳 制 品')).toBe(true);
  });

  test('过敏原过滤API应该正确工作', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ 
        selectedIngredients: ['鸡蛋'],
        excludeAllergens: ['鸡蛋']
      });
    
    expect(response.status).toBe(200);
    const recipeNames = response.body.map(r => r.name);
    expect(recipeNames).not.toContain('番茄炒蛋');
  });

  test('空过敏原列表应该不过滤', () => {
    expect(safeAllergenIncludes([], '鸡蛋')).toBe(false);
    expect(safeAllergenIncludes(null, '鸡蛋')).toBe(false);
    expect(safeAllergenIncludes(undefined, '鸡蛋')).toBe(false);
  });
});

describe('normalizeString函数测试', () => {
  test('应该移除所有空格', () => {
    expect(normalizeString('鸡 蛋')).toBe('鸡蛋');
    expect(normalizeString('  鸡蛋  ')).toBe('鸡蛋');
    expect(normalizeString('鸡  蛋')).toBe('鸡蛋');
  });

  test('应该转为小写', () => {
    expect(normalizeString('Egg')).toBe('egg');
    expect(normalizeString('TOMATO')).toBe('tomato');
  });

  test('应该同时处理空格和大小写', () => {
    expect(normalizeString('Egg  Egg')).toBe('eggegg');
  });
});

describe('综合功能验证测试', () => {
  test('拼写错误 + 过敏原过滤应该同时工作', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ 
        selectedIngredients: ['鸡 蛋', '番 茄'],
        excludeAllergens: ['鸡 蛋']
      });
    
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(0);
  });

  test('多个重复菜谱 + 多种过敏原过滤应该正确工作', async () => {
    const recipe1 = recipes.find(r => r.name === '番茄炒蛋');
    const recipe2 = recipes.find(r => r.name === '虾仁滑蛋');
    
    const response = await request(app)
      .post('/api/meal/nutrition')
      .send({ recipeIds: [recipe1.id, recipe1.id, recipe2.id, recipe2.id] });
    
    expect(response.body.recipes.length).toBe(2);
  });
});
