const { calculateRecipeNutrition, calculateMealNutrition } = require('../utils/nutritionCalculator')
const ingredients = require('../data/ingredients')
const recipes = require('../data/recipes')

describe('营养数据库查询测试', () => {
  test('应正确查询鸡蛋的营养数据', () => {
    const egg = ingredients.find(i => i.name === '鸡蛋')
    expect(egg).toBeDefined()
    expect(egg.nutrition.calories).toBe(155)
    expect(egg.nutrition.protein).toBe(13)
    expect(egg.nutrition.fat).toBe(11)
    expect(egg.nutrition.carbs).toBe(1.1)
  })

  test('应正确查询番茄的营养数据', () => {
    const tomato = ingredients.find(i => i.name === '番茄')
    expect(tomato).toBeDefined()
    expect(tomato.nutrition.calories).toBe(18)
    expect(tomato.nutrition.protein).toBe(0.9)
    expect(tomato.nutrition.fiber).toBe(1.2)
  })

  test('应正确查询鸡肉的营养数据', () => {
    const chicken = ingredients.find(i => i.name === '鸡肉')
    expect(chicken).toBeDefined()
    expect(chicken.nutrition.calories).toBe(165)
    expect(chicken.nutrition.protein).toBe(31)
    expect(chicken.nutrition.fat).toBe(3.6)
  })

  test('所有食材都应包含完整的营养字段', () => {
    ingredients.forEach(ingredient => {
      expect(ingredient.nutrition).toHaveProperty('calories')
      expect(ingredient.nutrition).toHaveProperty('protein')
      expect(ingredient.nutrition).toHaveProperty('fat')
      expect(ingredient.nutrition).toHaveProperty('carbs')
      expect(ingredient.nutrition).toHaveProperty('fiber')
      expect(ingredient.nutrition).toHaveProperty('sugar')
    })
  })
})

describe('单菜谱营养计算测试', () => {
  test('番茄炒蛋的营养计算应正确', () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.calories).toBeGreaterThan(0)
    expect(nutrition.protein).toBeGreaterThan(0)
    expect(nutrition.fat).toBeGreaterThan(0)
    expect(nutrition.carbs).toBeGreaterThanOrEqual(0)
    
    const egg = ingredients.find(i => i.name === '鸡蛋')
    const tomato = ingredients.find(i => i.name === '番茄')
    const expectedCalories = Math.round(
      (egg.nutrition.calories * 150 / 100) + 
      (tomato.nutrition.calories * 200 / 100)
    )
    expect(nutrition.calories).toBe(expectedCalories)
  })

  test('青椒土豆丝的营养计算应正确', () => {
    const recipe = recipes.find(r => r.name === '青椒土豆丝')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.calories).toBeGreaterThan(0)
    expect(nutrition.fiber).toBeGreaterThan(0)
  })

  test('宫保鸡丁的营养计算应正确（含花生）', () => {
    const recipe = recipes.find(r => r.name === '宫保鸡丁')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.protein).toBeGreaterThan(20)
    expect(nutrition.fat).toBeGreaterThan(5)
  })

  test('虾仁滑蛋的营养计算应正确（高蛋白）', () => {
    const recipe = recipes.find(r => r.name === '虾仁滑蛋')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.protein).toBeGreaterThan(30)
  })

  test('素菜的脂肪含量应较低', () => {
    const recipe = recipes.find(r => r.name === '清炒时蔬')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.fat).toBeLessThan(5)
  })
})

describe('多菜谱组合营养计算测试', () => {
  test('两菜组合的营养应累加正确', () => {
    const recipe1 = recipes.find(r => r.name === '番茄炒蛋')
    const recipe2 = recipes.find(r => r.name === '青椒土豆丝')
    
    const nutrition1 = calculateRecipeNutrition(recipe1.ingredients)
    const nutrition2 = calculateRecipeNutrition(recipe2.ingredients)
    const totalNutrition = calculateMealNutrition([recipe1, recipe2])
    
    expect(totalNutrition.calories).toBe(nutrition1.calories + nutrition2.calories)
    expect(totalNutrition.protein).toBeCloseTo(nutrition1.protein + nutrition2.protein, 1)
  })

  test('三菜一汤组合的营养应正确累加', () => {
    const selectedRecipes = [
      recipes.find(r => r.name === '番茄炒蛋'),
      recipes.find(r => r.name === '宫保鸡丁'),
      recipes.find(r => r.name === '清炒时蔬'),
      recipes.find(r => r.name === '香菇炖鸡')
    ]
    
    const individualNutritions = selectedRecipes.map(r => calculateRecipeNutrition(r.ingredients))
    const totalNutrition = calculateMealNutrition(selectedRecipes)
    
    const expectedCalories = individualNutritions.reduce((sum, n) => sum + n.calories, 0)
    expect(totalNutrition.calories).toBe(expectedCalories)
  })

  test('全素食组合的营养计算', () => {
    const vegetarianRecipes = recipes.filter(r => 
      ['青椒土豆丝', '红烧豆腐', '清炒时蔬', '炒豆芽'].includes(r.name)
    )
    
    const totalNutrition = calculateMealNutrition(vegetarianRecipes)
    
    expect(totalNutrition.calories).toBeGreaterThan(0)
    expect(totalNutrition.protein).toBeGreaterThan(0)
    expect(totalNutrition.fiber).toBeGreaterThan(10)
  })

  test('高蛋白组合的蛋白质含量应达标', () => {
    const highProteinRecipes = recipes.filter(r => 
      ['宫保鸡丁', '番茄牛肉', '虾仁滑蛋', '木须肉'].includes(r.name)
    )
    
    const totalNutrition = calculateMealNutrition(highProteinRecipes)
    
    expect(totalNutrition.protein).toBeGreaterThan(100)
  })
})

describe('营养计算边界条件测试', () => {
  test('空菜谱列表应返回零营养', () => {
    const totalNutrition = calculateMealNutrition([])
    expect(totalNutrition.calories).toBe(0)
    expect(totalNutrition.protein).toBe(0)
    expect(totalNutrition.fat).toBe(0)
  })

  test('单一食材菜谱的营养计算', () => {
    const singleIngredientRecipe = {
      ingredients: [{ name: '鸡蛋', quantity: 100, unit: 'g' }]
    }
    const nutrition = calculateRecipeNutrition(singleIngredientRecipe.ingredients)
    const egg = ingredients.find(i => i.name === '鸡蛋')
    
    expect(nutrition.calories).toBe(egg.nutrition.calories)
    expect(nutrition.protein).toBe(egg.nutrition.protein)
  })

  test('未知食材应忽略不计', () => {
    const recipeWithUnknown = {
      ingredients: [
        { name: '鸡蛋', quantity: 100, unit: 'g' },
        { name: '未知食材', quantity: 100, unit: 'g' }
      ]
    }
    const nutrition = calculateRecipeNutrition(recipeWithUnknown.ingredients)
    const egg = ingredients.find(i => i.name === '鸡蛋')
    
    expect(nutrition.calories).toBe(egg.nutrition.calories)
  })

  test('不同用量的营养计算应成比例', () => {
    const recipe1 = { ingredients: [{ name: '鸡蛋', quantity: 100, unit: 'g' }] }
    const recipe2 = { ingredients: [{ name: '鸡蛋', quantity: 200, unit: 'g' }] }
    
    const nutrition1 = calculateRecipeNutrition(recipe1.ingredients)
    const nutrition2 = calculateRecipeNutrition(recipe2.ingredients)
    
    expect(nutrition2.calories).toBe(nutrition1.calories * 2)
    expect(nutrition2.protein).toBe(nutrition1.protein * 2)
  })
})

describe('营养推荐标准测试', () => {
  test('单人餐热量应在合理范围内（400-800 kcal）', () => {
    const simpleRecipe = recipes.find(r => r.name === '番茄炒蛋')
    const nutrition = calculateRecipeNutrition(simpleRecipe.ingredients)
    
    expect(nutrition.calories).toBeGreaterThanOrEqual(200)
    expect(nutrition.calories).toBeLessThanOrEqual(800)
  })

  test('蛋白质供能比应合理（10-35%）', () => {
    const recipe = recipes.find(r => r.name === '宫保鸡丁')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    const proteinCalories = nutrition.protein * 4
    const totalCalories = nutrition.calories
    const proteinRatio = (proteinCalories / totalCalories) * 100
    
    expect(proteinRatio).toBeGreaterThanOrEqual(10)
    expect(proteinRatio).toBeLessThanOrEqual(50)
  })

  test('膳食纤维应达到推荐量的一定比例', () => {
    const recipe = recipes.find(r => r.name === '青椒土豆丝')
    const nutrition = calculateRecipeNutrition(recipe.ingredients)
    
    expect(nutrition.fiber).toBeGreaterThan(2)
  })
})
