import React from 'react'

function NutritionAnalysis({ nutritionData }) {
  const { totalNutrition, recipes } = nutritionData

  const nutritionLabels = [
    { key: 'calories', label: '卡路里', unit: 'kcal' },
    { key: 'protein', label: '蛋白质', unit: 'g' },
    { key: 'fat', label: '脂肪', unit: 'g' },
    { key: 'carbs', label: '碳水化合物', unit: 'g' },
    { key: 'fiber', label: '膳食纤维', unit: 'g' },
    { key: 'sugar', label: '糖分', unit: 'g' }
  ]

  return (
    <div className="nutrition-section">
      <h2>📊 营养分析报告</h2>
      
      <div style={{ marginBottom: '20px', color: '#666' }}>
        <strong>分析菜品：</strong>
        {recipes.map(r => r.name).join('、')}
      </div>

      <div className="nutrition-grid">
        {nutritionLabels.map(item => (
          <div key={item.key} className="nutrition-item">
            <div className="value">{totalNutrition[item.key]}</div>
            <div className="label">{item.label} ({item.unit})</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
        <h4 style={{ marginBottom: '15px', color: '#333' }}>💡 营养小贴士</h4>
        <ul style={{ color: '#666', lineHeight: '1.8', paddingLeft: '20px' }}>
          <li>成人每日推荐摄入热量约 2000-2500 kcal</li>
          <li>蛋白质建议摄入 50-70g/天，有助于肌肉修复</li>
          <li>脂肪摄入应控制在总热量的 20-30%</li>
          <li>膳食纤维推荐 25-30g/天，有助于消化</li>
          <li>糖分摄入建议不超过 50g/天</li>
        </ul>
      </div>
    </div>
  )
}

export default NutritionAnalysis
