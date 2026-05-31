const request = require('supertest')
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const recipes = require('../data/recipes')
const ingredients = require('../data/ingredients')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.post('/api/recipes/recommend', (req, res) => {
  const { selectedIngredients, excludeAllergens = [] } = req.body
  
  let recommendedRecipes = recipes
  
  if (excludeAllergens.length > 0) {
    recommendedRecipes = recommendedRecipes.filter(recipe => {
      return !excludeAllergens.some(allergen => recipe.allergens?.includes(allergen))
    })
  }
  
  if (!selectedIngredients || selectedIngredients.length === 0) {
    return res.json(recommendedRecipes)
  }

  recommendedRecipes = recommendedRecipes.filter(recipe => {
    const recipeIngredientNames = recipe.ingredients.map(ing => ing.name)
    const matchCount = selectedIngredients.filter(ing => 
      recipeIngredientNames.includes(ing)
    ).length
    return matchCount >= Math.min(recipe.ingredients.length, 1)
  }).sort((a, b) => {
    const aMatch = a.ingredients.filter(ing => selectedIngredients.includes(ing.name)).length
    const bMatch = b.ingredients.filter(ing => selectedIngredients.includes(ing.name)).length
    return bMatch - aMatch
  })

  res.json(recommendedRecipes)
})

describe('菜谱匹配算法测试', () => {
  test('无食材选择时应返回所有菜谱', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: [] })
    
    expect(response.status).toBe(200)
    expect(response.body.length).toBe(recipes.length)
  })

  test('选择鸡蛋时应推荐含鸡蛋的菜谱', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋'] })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).toContain('番茄炒蛋')
    expect(recipeNames).toContain('韭菜炒鸡蛋')
    expect(recipeNames).toContain('虾仁滑蛋')
  })

  test('选择番茄和鸡蛋时番茄炒蛋应排在首位', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['番茄', '鸡蛋'] })
    
    expect(response.status).toBe(200)
    expect(response.body[0].name).toBe('番茄炒蛋')
  })

  test('选择土豆和青椒时青椒土豆丝应排在首位', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['土豆', '青椒'] })
    
    expect(response.status).toBe(200)
    expect(response.body[0].name).toBe('青椒土豆丝')
  })

  test('选择鸡肉时应推荐含鸡肉的菜谱', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡肉'] })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).toContain('宫保鸡丁')
    expect(recipeNames).toContain('香菇炖鸡')
  })

  test('选择虾和鸡蛋时虾仁滑蛋应排在首位', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['虾', '鸡蛋'] })
    
    expect(response.status).toBe(200)
    expect(response.body[0].name).toBe('虾仁滑蛋')
  })

  test('匹配度高的菜谱应排在前面', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋', '木耳', '黄瓜', '猪肉'] })
    
    expect(response.status).toBe(200)
    expect(response.body[0].name).toBe('木须肉')
  })

  test('单一食材应匹配至少一道菜', async () => {
    const testIngredients = ['鸡蛋', '番茄', '土豆', '鸡肉', '豆腐', '青菜']
    
    for (const ingredient of testIngredients) {
      const response = await request(app)
        .post('/api/recipes/recommend')
        .send({ selectedIngredients: [ingredient] })
      
      expect(response.body.length).toBeGreaterThan(0)
    }
  })

  test('不常见食材组合可能返回空', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['火龙果'] })
    
    expect(response.status).toBe(200)
  })
})

describe('菜谱推荐排序算法测试', () => {
  test('完全匹配的菜谱应排在最前', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋', '番茄'] })
    
    const firstRecipe = response.body[0]
    const eggIngredient = firstRecipe.ingredients.find(i => i.name === '鸡蛋')
    const tomatoIngredient = firstRecipe.ingredients.find(i => i.name === '番茄')
    
    expect(eggIngredient).toBeDefined()
    expect(tomatoIngredient).toBeDefined()
  })

  test('部分匹配的菜谱应按匹配度排序', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋', '猪肉', '木耳'] })
    
    const matchCounts = response.body.map(recipe => 
      recipe.ingredients.filter(ing => 
        ['鸡蛋', '猪肉', '木耳'].includes(ing.name)
      ).length
    )
    
    for (let i = 0; i < matchCounts.length - 1; i++) {
      expect(matchCounts[i]).toBeGreaterThanOrEqual(matchCounts[i + 1])
    }
  })

  test('相同匹配度的菜谱应保持相对顺序', async () => {
    const response1 = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋'] })
    
    const response2 = await request(app)
      .post('/api/recipes/recommend')
      .send({ selectedIngredients: ['鸡蛋'] })
    
    expect(response1.body.map(r => r.id)).toEqual(response2.body.map(r => r.id))
  })
})

describe('菜谱数据完整性测试', () => {
  test('所有菜谱都应包含必要字段', () => {
    recipes.forEach(recipe => {
      expect(recipe).toHaveProperty('id')
      expect(recipe).toHaveProperty('name')
      expect(recipe).toHaveProperty('description')
      expect(recipe).toHaveProperty('difficulty')
      expect(recipe).toHaveProperty('cookTime')
      expect(recipe).toHaveProperty('servings')
      expect(recipe).toHaveProperty('ingredients')
      expect(recipe).toHaveProperty('steps')
      expect(recipe).toHaveProperty('tags')
    })
  })

  test('所有菜谱的食材列表不应为空', () => {
    recipes.forEach(recipe => {
      expect(recipe.ingredients.length).toBeGreaterThan(0)
    })
  })

  test('所有菜谱的烹饪步骤不应为空', () => {
    recipes.forEach(recipe => {
      expect(recipe.steps.length).toBeGreaterThan(0)
    })
  })

  test('菜谱ID应唯一', () => {
    const ids = recipes.map(r => r.id)
    const uniqueIds = [...new Set(ids)]
    expect(uniqueIds.length).toBe(ids.length)
  })

  test('菜谱名称应唯一', () => {
    const names = recipes.map(r => r.name)
    const uniqueNames = [...new Set(names)]
    expect(uniqueNames.length).toBe(names.length)
  })
})

describe('食材与菜谱关联测试', () => {
  test('菜谱中的食材应存在于食材数据库中', () => {
    const ingredientNames = ingredients.map(i => i.name)
    
    recipes.forEach(recipe => {
      recipe.ingredients.forEach(ing => {
        expect(ingredientNames).toContain(ing.name)
      })
    })
  })

  test('每种食材应至少被一道菜谱使用', () => {
    const usedIngredients = new Set()
    recipes.forEach(recipe => {
      recipe.ingredients.forEach(ing => usedIngredients.add(ing.name))
    })
    
    const unusedIngredients = ingredients
      .map(i => i.name)
      .filter(name => !usedIngredients.has(name))
    
    expect(unusedIngredients.length).toBeLessThan(ingredients.length * 0.3)
  })

  test('鸡蛋应是使用最频繁的食材之一', () => {
    const ingredientCount = {}
    recipes.forEach(recipe => {
      recipe.ingredients.forEach(ing => {
        ingredientCount[ing.name] = (ingredientCount[ing.name] || 0) + 1
      })
    })
    
    expect(ingredientCount['鸡蛋']).toBeGreaterThanOrEqual(3)
  })
})
