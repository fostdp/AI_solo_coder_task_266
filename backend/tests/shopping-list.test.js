const request = require('supertest')
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const recipes = require('../data/recipes')
const ingredients = require('../data/ingredients')
const mealPlans = require('../data/mealPlans')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.post('/api/shopping-list', (req, res) => {
  const { recipeIds, servings = {} } = req.body
  
  if (!recipeIds || recipeIds.length === 0) {
    return res.status(400).json({ error: 'No recipes selected' })
  }

  const shoppingList = {}
  
  recipeIds.forEach(recipeId => {
    const recipe = recipes.find(r => r.id === recipeId)
    if (!recipe) return
    
    const servingMultiplier = servings[recipeId] || 1
    
    recipe.ingredients.forEach(ing => {
      const key = ing.name
      if (!shoppingList[key]) {
        shoppingList[key] = {
          name: ing.name,
          quantity: 0,
          unit: ing.unit,
          category: ingredients.find(i => i.name === ing.name)?.category || '其他'
        }
      }
      shoppingList[key].quantity += ing.quantity * servingMultiplier
    })
  })

  const categorizedList = {}
  Object.values(shoppingList).forEach(item => {
    if (!categorizedList[item.category]) {
      categorizedList[item.category] = []
    }
    categorizedList[item.category].push(item)
  })

  res.json({ items: Object.values(shoppingList), categorized: categorizedList })
})

app.get('/api/meal-plans', (req, res) => {
  res.json(mealPlans)
})

app.post('/api/meal-plans/:id/shopping-list', (req, res) => {
  const planId = parseInt(req.params.id)
  const plan = mealPlans.find(p => p.id === planId)
  
  if (!plan) {
    return res.status(404).json({ error: 'Meal plan not found' })
  }

  const allRecipeIds = []
  Object.values(plan.plan).forEach(day => {
    Object.values(day).forEach(meal => {
      allRecipeIds.push(meal.recipeId)
    })
  })

  const shoppingList = {}
  const uniqueRecipeIds = [...new Set(allRecipeIds)]
  
  uniqueRecipeIds.forEach(recipeId => {
    const recipe = recipes.find(r => r.id === recipeId)
    if (!recipe) return
    
    recipe.ingredients.forEach(ing => {
      const key = ing.name
      if (!shoppingList[key]) {
        shoppingList[key] = {
          name: ing.name,
          quantity: 0,
          unit: ing.unit,
          category: ingredients.find(i => i.name === ing.name)?.category || '其他'
        }
      }
      shoppingList[key].quantity += ing.quantity
    })
  })

  const categorizedList = {}
  Object.values(shoppingList).forEach(item => {
    if (!categorizedList[item.category]) {
      categorizedList[item.category] = []
    }
    categorizedList[item.category].push(item)
  })

  res.json({ plan, items: Object.values(shoppingList), categorized: categorizedList })
})

const ingredientSubstitutions = {
  '鸡蛋': [
    { substitute: '豆腐', reason: '素食替代', nutritionRatio: 0.7 },
    { substitute: '酸奶', reason: '烘焙替代', nutritionRatio: 0.8 }
  ],
  '鸡肉': [
    { substitute: '豆腐', reason: '素食替代', nutritionRatio: 0.8 },
    { substitute: '猪肉', reason: '肉类替代', nutritionRatio: 0.9 }
  ],
  '牛肉': [
    { substitute: '猪肉', reason: '肉类替代', nutritionRatio: 0.9 },
    { substitute: '鸡肉', reason: '低脂替代', nutritionRatio: 0.85 }
  ],
  '豆腐': [
    { substitute: '鸡蛋', reason: '高蛋白替代', nutritionRatio: 1.1 },
    { substitute: '豆芽', reason: '素菜替代', nutritionRatio: 0.6 }
  ],
  '牛奶': [
    { substitute: '豆浆', reason: '无乳糖替代', nutritionRatio: 0.9 },
    { substitute: '酸奶', reason: '发酵替代', nutritionRatio: 0.95 }
  ]
}

function getSubstitutions(ingredientName) {
  return ingredientSubstitutions[ingredientName] || []
}

describe('购物清单生成测试', () => {
  test('单菜谱应生成正确的购物清单', async () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋')
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ recipeIds: [recipe.id] })
    
    expect(response.status).toBe(200)
    expect(response.body.items.length).toBe(recipe.ingredients.length)
    
    const ingredientNames = response.body.items.map(i => i.name)
    recipe.ingredients.forEach(ing => {
      expect(ingredientNames).toContain(ing.name)
    })
  })

  test('多菜谱应合并相同食材', async () => {
    const recipe1 = recipes.find(r => r.name === '番茄炒蛋')
    const recipe2 = recipes.find(r => r.name === '韭菜炒鸡蛋')
    
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ recipeIds: [recipe1.id, recipe2.id] })
    
    expect(response.status).toBe(200)
    
    const eggItem = response.body.items.find(i => i.name === '鸡蛋')
    expect(eggItem).toBeDefined()
    expect(eggItem.quantity).toBeGreaterThan(100)
  })

  test('购物清单应按类别分组', async () => {
    const recipe = recipes.find(r => r.name === '木须肉')
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ recipeIds: [recipe.id] })
    
    expect(response.status).toBe(200)
    expect(response.body.categorized).toBeDefined()
    expect(Object.keys(response.body.categorized).length).toBeGreaterThan(0)
  })

  test('空菜谱列表应返回错误', async () => {
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ recipeIds: [] })
    
    expect(response.status).toBe(400)
  })

  test('份量倍数应正确计算', async () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋')
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ 
        recipeIds: [recipe.id],
        servings: { [recipe.id]: 2 }
      })
    
    expect(response.status).toBe(200)
    const eggItem = response.body.items.find(i => i.name === '鸡蛋')
    expect(eggItem.quantity).toBe(300)
  })

  test('购物清单应包含正确的数量和单位', async () => {
    const recipe = recipes.find(r => r.name === '青椒土豆丝')
    const response = await request(app)
      .post('/api/shopping-list')
      .send({ recipeIds: [recipe.id] })
    
    expect(response.status).toBe(200)
    response.body.items.forEach(item => {
      expect(item.quantity).toBeGreaterThan(0)
      expect(item.unit).toBeDefined()
    })
  })

  test('一周饮食计划应生成完整购物清单', async () => {
    const planId = 1
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    expect(response.body.items.length).toBeGreaterThan(5)
    expect(response.body.categorized).toBeDefined()
  })

  test('高蛋白饮食计划应包含较多肉类', async () => {
    const planId = 2
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    const meatItems = response.body.categorized['肉类'] || []
    expect(meatItems.length).toBeGreaterThan(0)
  })

  test('素食饮食计划不应包含肉类', async () => {
    const planId = 3
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    const allNames = response.body.items.map(i => i.name)
    expect(allNames).not.toContain('鸡肉')
    expect(allNames).not.toContain('猪肉')
    expect(allNames).not.toContain('牛肉')
  })
})

describe('食材替代规则测试', () => {
  test('鸡蛋应有替代选项', () => {
    const substitutions = getSubstitutions('鸡蛋')
    expect(substitutions.length).toBeGreaterThan(0)
    expect(substitutions.map(s => s.substitute)).toContain('豆腐')
  })

  test('鸡肉应有素食替代选项', () => {
    const substitutions = getSubstitutions('鸡肉')
    const vegSubstitute = substitutions.find(s => s.reason === '素食替代')
    expect(vegSubstitute).toBeDefined()
    expect(vegSubstitute.substitute).toBe('豆腐')
  })

  test('替代选项应包含营养比例', () => {
    const substitutions = getSubstitutions('鸡蛋')
    substitutions.forEach(sub => {
      expect(sub.nutritionRatio).toBeDefined()
      expect(sub.nutritionRatio).toBeGreaterThan(0)
      expect(sub.nutritionRatio).toBeLessThanOrEqual(2)
    })
  })

  test('常见食材都应有替代选项', () => {
    const commonIngredients = ['鸡蛋', '鸡肉', '牛肉', '豆腐', '牛奶']
    commonIngredients.forEach(ing => {
      const substitutions = getSubstitutions(ing)
      expect(substitutions.length).toBeGreaterThan(0)
    })
  })

  test('不常见食材可能没有替代选项', () => {
    const substitutions = getSubstitutions('火龙果')
    expect(substitutions.length).toBe(0)
  })

  test('替代选项应有明确的替代原因', () => {
    const substitutions = getSubstitutions('鸡蛋')
    substitutions.forEach(sub => {
      expect(sub.reason).toBeDefined()
      expect(typeof sub.reason).toBe('string')
      expect(sub.reason.length).toBeGreaterThan(0)
    })
  })
})

describe('饮食计划数据测试', () => {
  test('所有饮食计划都应包含必要字段', () => {
    mealPlans.forEach(plan => {
      expect(plan).toHaveProperty('id')
      expect(plan).toHaveProperty('name')
      expect(plan).toHaveProperty('description')
      expect(plan).toHaveProperty('targetCalories')
      expect(plan).toHaveProperty('plan')
    })
  })

  test('每天饮食计划应包含早中晚三餐', () => {
    mealPlans.forEach(plan => {
      Object.values(plan.plan).forEach(dayMeals => {
        expect(dayMeals).toHaveProperty('breakfast')
        expect(dayMeals).toHaveProperty('lunch')
        expect(dayMeals).toHaveProperty('dinner')
      })
    })
  })

  test('每餐都应关联有效的菜谱ID', () => {
    const recipeIds = recipes.map(r => r.id)
    mealPlans.forEach(plan => {
      Object.values(plan.plan).forEach(dayMeals => {
        Object.values(dayMeals).forEach(meal => {
          expect(recipeIds).toContain(meal.recipeId)
        })
      })
    })
  })

  test('目标热量应在合理范围内', () => {
    mealPlans.forEach(plan => {
      expect(plan.targetCalories).toBeGreaterThanOrEqual(1000)
      expect(plan.targetCalories).toBeLessThanOrEqual(3000)
    })
  })

  test('饮食计划ID应唯一', () => {
    const ids = mealPlans.map(p => p.id)
    const uniqueIds = [...new Set(ids)]
    expect(uniqueIds.length).toBe(ids.length)
  })

  test('应能获取所有饮食计划列表', async () => {
    const response = await request(app).get('/api/meal-plans')
    expect(response.status).toBe(200)
    expect(response.body.length).toBe(mealPlans.length)
  })
})

describe('购物清单实际应用场景测试', () => {
  test('三口之家一周采购清单应合理', async () => {
    const planId = 4
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    const totalItems = response.body.items.length
    expect(totalItems).toBeGreaterThan(5)
    expect(totalItems).toBeLessThan(20)
  })

  test('减脂计划应包含较多蔬菜', async () => {
    const planId = 1
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    const vegetableItems = response.body.categorized['蔬菜'] || []
    expect(vegetableItems.length).toBeGreaterThanOrEqual(3)
  })

  test('增肌计划应包含大量蛋白质食材', async () => {
    const planId = 2
    const response = await request(app)
      .post(`/api/meal-plans/${planId}/shopping-list`)
    
    expect(response.status).toBe(200)
    const proteinSources = ['鸡蛋', '鸡肉', '牛肉', '虾', '豆腐']
    const hasProteinSource = response.body.items.some(item => 
      proteinSources.includes(item.name)
    )
    expect(hasProteinSource).toBe(true)
  })
})

describe('食材替代与营养补偿测试', () => {
  test('替代食材的营养比例应合理', () => {
    const allSubstitutions = Object.values(ingredientSubstitutions).flat()
    allSubstitutions.forEach(sub => {
      expect(sub.nutritionRatio).toBeGreaterThan(0.5)
      expect(sub.nutritionRatio).toBeLessThan(1.5)
    })
  })

  test('素食替代应提供合理的营养补偿', () => {
    const chickenSubs = getSubstitutions('鸡肉')
    const vegSub = chickenSubs.find(s => s.reason === '素食替代')
    expect(vegSub.nutritionRatio).toBeGreaterThan(0.7)
  })

  test('替代原因分类应清晰', () => {
    const reasonCategories = ['素食替代', '肉类替代', '烘焙替代', 
                              '低脂替代', '高蛋白替代', '素菜替代', '无乳糖替代', '发酵替代']
    
    const allSubstitutions = Object.values(ingredientSubstitutions).flat()
    allSubstitutions.forEach(sub => {
      expect(reasonCategories).toContain(sub.reason)
    })
  })
})
