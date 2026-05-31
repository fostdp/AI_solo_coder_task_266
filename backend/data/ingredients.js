const ingredients = [
  { id: 1, name: '鸡蛋', category: '蛋类', allergens: ['鸡蛋'], nutrition: { calories: 155, protein: 13, fat: 11, carbs: 1.1, fiber: 0, sugar: 1.1 } },
  { id: 2, name: '番茄', category: '蔬菜', allergens: [], nutrition: { calories: 18, protein: 0.9, fat: 0.2, carbs: 3.9, fiber: 1.2, sugar: 2.6 } },
  { id: 3, name: '土豆', category: '蔬菜', allergens: [], nutrition: { calories: 77, protein: 2, fat: 0.1, carbs: 17, fiber: 2.2, sugar: 0.8 } },
  { id: 4, name: '鸡肉', category: '肉类', allergens: [], nutrition: { calories: 165, protein: 31, fat: 3.6, carbs: 0, fiber: 0, sugar: 0 } },
  { id: 5, name: '牛肉', category: '肉类', allergens: [], nutrition: { calories: 250, protein: 26, fat: 15, carbs: 0, fiber: 0, sugar: 0 } },
  { id: 6, name: '猪肉', category: '肉类', allergens: [], nutrition: { calories: 242, protein: 27, fat: 14, carbs: 0, fiber: 0, sugar: 0 } },
  { id: 7, name: '米饭', category: '主食', allergens: [], nutrition: { calories: 130, protein: 2.7, fat: 0.3, carbs: 28, fiber: 0.4, sugar: 0 } },
  { id: 8, name: '面条', category: '主食', allergens: ['小麦', '麸质'], nutrition: { calories: 138, protein: 4.5, fat: 1.5, carbs: 25, fiber: 1.2, sugar: 0.6 } },
  { id: 9, name: '青菜', category: '蔬菜', allergens: [], nutrition: { calories: 15, protein: 1.5, fat: 0.2, carbs: 2.7, fiber: 1.6, sugar: 1.3 } },
  { id: 10, name: '豆腐', category: '豆制品', allergens: ['大豆'], nutrition: { calories: 76, protein: 8, fat: 4.8, carbs: 1.9, fiber: 0.3, sugar: 0.3 } },
  { id: 11, name: '木耳', category: '蔬菜', allergens: [], nutrition: { calories: 29, protein: 2.7, fat: 0.2, carbs: 6, fiber: 2.6, sugar: 1.7 } },
  { id: 12, name: '胡萝卜', category: '蔬菜', allergens: [], nutrition: { calories: 41, protein: 0.9, fat: 0.2, carbs: 10, fiber: 2.8, sugar: 4.7 } },
  { id: 13, name: '黄瓜', category: '蔬菜', allergens: [], nutrition: { calories: 16, protein: 0.6, fat: 0.1, carbs: 3.6, fiber: 0.5, sugar: 1.7 } },
  { id: 14, name: '洋葱', category: '蔬菜', allergens: [], nutrition: { calories: 40, protein: 1.1, fat: 0.1, carbs: 9.3, fiber: 1.7, sugar: 4.7 } },
  { id: 15, name: '青椒', category: '蔬菜', allergens: [], nutrition: { calories: 20, protein: 0.9, fat: 0.2, carbs: 4.6, fiber: 1.7, sugar: 2.4 } },
  { id: 16, name: '鱼', category: '肉类', allergens: ['鱼类'], nutrition: { calories: 206, protein: 22, fat: 12, carbs: 0, fiber: 0, sugar: 0 } },
  { id: 17, name: '虾', category: '肉类', allergens: ['甲壳类'], nutrition: { calories: 99, protein: 24, fat: 0.3, carbs: 0.2, fiber: 0, sugar: 0 } },
  { id: 18, name: '豆芽', category: '蔬菜', allergens: ['大豆'], nutrition: { calories: 30, protein: 3, fat: 0.2, carbs: 6, fiber: 1.6, sugar: 1.8 } },
  { id: 19, name: '韭菜', category: '蔬菜', allergens: [], nutrition: { calories: 29, protein: 2.5, fat: 0.4, carbs: 5.5, fiber: 1.8, sugar: 2.4 } },
  { id: 20, name: '香菇', category: '蔬菜', allergens: [], nutrition: { calories: 34, protein: 2.2, fat: 0.5, carbs: 6.8, fiber: 3.3, sugar: 2.2 } },
  { id: 21, name: '牛奶', category: '乳制品', allergens: ['乳制品', '乳糖'], nutrition: { calories: 42, protein: 3.4, fat: 1, carbs: 5, fiber: 0, sugar: 5 } },
  { id: 22, name: '花生', category: '坚果', allergens: ['坚果', '花生'], nutrition: { calories: 567, protein: 25, fat: 49, carbs: 16, fiber: 8.5, sugar: 4.7 } }
];

module.exports = ingredients;
