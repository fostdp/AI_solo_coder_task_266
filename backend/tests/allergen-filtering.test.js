const request = require('supertest')
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const recipes = require('../data/recipes')
const ingredients = require('../data/ingredients')

const app = express()
app.use(cors())
app.use(bodyParser.json())

app.get('/api/ingredients/allergens', (req, res) => {
  const allAllergens = [...new Set(ingredients.flatMap(i => i.allergens || []))]
  res.json(allAllergens)
})

app.get('/api/recipes', (req, res) => {
  const { excludeAllergens } = req.query
  
  let filteredRecipes = recipes
  
  if (excludeAllergens) {
    const allergenList = excludeAllergens.split(',')
    filteredRecipes = recipes.filter(recipe => {
      return !allergenList.some(allergen => recipe.allergens?.includes(allergen))
    })
  }
  
  res.json(filteredRecipes)
})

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

describe('过敏原数据完整性测试', () => {
  test('应能获取所有过敏原列表', async () => {
    const response = await request(app).get('/api/ingredients/allergens')
    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test('过敏原列表应包含鸡蛋', () => {
    const egg = ingredients.find(i => i.name === '鸡蛋')
    expect(egg.allergens).toContain('鸡蛋')
  })

  test('虾应包含甲壳类过敏原', () => {
    const shrimp = ingredients.find(i => i.name === '虾')
    expect(shrimp.allergens).toContain('甲壳类')
  })

  test('鱼应包含鱼类过敏原', () => {
    const fish = ingredients.find(i => i.name === '鱼')
    expect(fish.allergens).toContain('鱼类')
  })

  test('豆腐应包含大豆过敏原', () => {
    const tofu = ingredients.find(i => i.name === '豆腐')
    expect(tofu.allergens).toContain('大豆')
  })

  test('豆芽应包含大豆过敏原', () => {
    const beanSprout = ingredients.find(i => i.name === '豆芽')
    expect(beanSprout.allergens).toContain('大豆')
  })

  test('面条应包含小麦和麸质过敏原', () => {
    const noodle = ingredients.find(i => i.name === '面条')
    expect(noodle.allergens).toContain('小麦')
    expect(noodle.allergens).toContain('麸质')
  })

  test('蔬菜类食材不应含过敏原', () => {
    const vegetableIngredients = ingredients.filter(i => i.category === '蔬菜')
    vegetableIngredients.forEach(veg => {
      if (veg.allergens) {
        expect(veg.allergens.length).toBe(0)
      }
    })
  })

  test('肉类（除鱼虾）不应含过敏原', () => {
    const meatIngredients = ingredients.filter(i => 
      i.category === '肉类' && !['鱼', '虾'].includes(i.name)
    )
    meatIngredients.forEach(meat => {
      if (meat.allergens) {
        expect(meat.allergens.length).toBe(0)
      }
    })
  })
})

describe('菜谱过敏原标记测试', () => {
  test('番茄炒蛋应标记鸡蛋过敏原', () => {
    const recipe = recipes.find(r => r.name === '番茄炒蛋')
    expect(recipe.allergens).toContain('鸡蛋')
  })

  test('虾仁滑蛋应标记鸡蛋和甲壳类过敏原', () => {
    const recipe = recipes.find(r => r.name === '虾仁滑蛋')
    expect(recipe.allergens).toContain('鸡蛋')
    expect(recipe.allergens).toContain('甲壳类')
  })

  test('宫保鸡丁应标记花生过敏原', () => {
    const recipe = recipes.find(r => r.name === '宫保鸡丁')
    expect(recipe.allergens).toContain('花生')
  })

  test('红烧豆腐应标记大豆过敏原', () => {
    const recipe = recipes.find(r => r.name === '红烧豆腐')
    expect(recipe.allergens).toContain('大豆')
  })

  test('清蒸鱼应标记鱼类过敏原', () => {
    const recipe = recipes.find(r => r.name === '清蒸鱼')
    expect(recipe.allergens).toContain('鱼类')
  })

  test('炒豆芽应标记大豆过敏原', () => {
    const recipe = recipes.find(r => r.name === '炒豆芽')
    expect(recipe.allergens).toContain('大豆')
  })

  test('青椒土豆丝不应含过敏原', () => {
    const recipe = recipes.find(r => r.name === '青椒土豆丝')
    expect(recipe.allergens.length).toBe(0)
  })

  test('清炒时蔬不应含过敏原', () => {
    const recipe = recipes.find(r => r.name === '清炒时蔬')
    expect(recipe.allergens.length).toBe(0)
  })

  test('所有含鸡蛋的菜谱都应标记鸡蛋过敏原', () => {
    const eggRecipes = recipes.filter(r => 
      r.ingredients.some(ing => ing.name === '鸡蛋')
    )
    eggRecipes.forEach(recipe => {
      expect(recipe.allergens).toContain('鸡蛋')
    })
  })
})

describe('过敏原过滤功能测试', () => {
  test('排除鸡蛋过敏原应过滤所有含鸡蛋的菜谱', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鸡蛋' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).not.toContain('番茄炒蛋')
    expect(recipeNames).not.toContain('韭菜炒鸡蛋')
    expect(recipeNames).not.toContain('虾仁滑蛋')
    expect(recipeNames).not.toContain('木须肉')
  })

  test('排除大豆过敏原应过滤所有含大豆的菜谱', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '大豆' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).not.toContain('红烧豆腐')
    expect(recipeNames).not.toContain('炒豆芽')
  })

  test('排除多种过敏原应同时过滤', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鸡蛋,大豆' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).not.toContain('番茄炒蛋')
    expect(recipeNames).not.toContain('红烧豆腐')
    expect(recipeNames).not.toContain('炒豆芽')
  })

  test('推荐接口应支持过敏原过滤', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ 
        selectedIngredients: ['鸡蛋', '番茄'],
        excludeAllergens: ['鸡蛋']
      })
    
    expect(response.status).toBe(200)
    expect(response.body.length).toBe(0)
  })

  test('排除甲壳类过敏原应过滤虾仁滑蛋', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '甲壳类' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).not.toContain('虾仁滑蛋')
  })

  test('排除鱼类过敏原应过滤清蒸鱼', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鱼类' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).not.toContain('清蒸鱼')
  })

  test('过敏原过滤应保留不含过敏原的菜谱', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鸡蛋' })
    
    expect(response.status).toBe(200)
    const recipeNames = response.body.map(r => r.name)
    expect(recipeNames).toContain('青椒土豆丝')
    expect(recipeNames).toContain('清炒时蔬')
  })

  test('空过敏原列表应不过滤任何菜谱', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '' })
    
    expect(response.status).toBe(200)
    expect(response.body.length).toBe(recipes.length)
  })

  test('不存在的过敏原应不影响过滤结果', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '不存在的过敏原' })
    
    expect(response.status).toBe(200)
    expect(response.body.length).toBe(recipes.length)
  })
})

describe('过敏原过滤准确性验证', () => {
  test('过滤后的菜谱不应包含被排除的过敏原', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鸡蛋,大豆' })
    
    response.body.forEach(recipe => {
      if (recipe.allergens && recipe.allergens.length > 0) {
        expect(recipe.allergens).not.toContain('鸡蛋')
        expect(recipe.allergens).not.toContain('大豆')
      }
    })
  })

  test('严格素食者食谱应不含动物源过敏原', async () => {
    const response = await request(app)
      .get('/api/recipes')
      .query({ excludeAllergens: '鸡蛋,鱼类,甲壳类' })
    
    const veganRecipes = response.body.filter(r => 
      ['青椒土豆丝', '红烧豆腐', '清炒时蔬', '炒豆芽'].includes(r.name)
    )
    
    veganRecipes.forEach(recipe => {
      const hasAnimalProduct = recipe.ingredients.some(ing => 
        ['鸡蛋', '鱼', '虾', '鸡肉', '猪肉', '牛肉'].includes(ing.name)
      )
      expect(hasAnimalProduct).toBe(false)
    })
  })

  test('推荐算法与过敏原过滤应协同工作', async () => {
    const response = await request(app)
      .post('/api/recipes/recommend')
      .send({ 
        selectedIngredients: ['鸡蛋', '豆腐', '番茄'],
        excludeAllergens: ['鸡蛋']
      })
    
    expect(response.status).toBe(200)
    response.body.forEach(recipe => {
      expect(recipe.allergens).not.toContain('鸡蛋')
    })
  })
})

describe('过敏原警告提示测试', () => {
  test('含过敏原的菜谱应有明确标记', () => {
    const allergenRecipes = recipes.filter(r => 
      r.allergens && r.allergens.length > 0
    )
    
    allergenRecipes.forEach(recipe => {
      expect(recipe.allergens).toBeDefined()
      expect(Array.isArray(recipe.allergens)).toBe(true)
      expect(recipe.allergens.length).toBeGreaterThan(0)
    })
  })

  test('菜谱过敏原应与食材过敏原一致', () => {
    recipes.forEach(recipe => {
      const ingredientAllergens = new Set()
      recipe.ingredients.forEach(ing => {
        const ingredient = ingredients.find(i => i.name === ing.name)
        if (ingredient && ingredient.allergens) {
          ingredient.allergens.forEach(a => ingredientAllergens.add(a))
        }
      })
      
      const recipeAllergens = new Set(recipe.allergens || [])
      ingredientAllergens.forEach(a => {
        expect(recipeAllergens.has(a)).toBe(true)
      })
    })
  })
})
