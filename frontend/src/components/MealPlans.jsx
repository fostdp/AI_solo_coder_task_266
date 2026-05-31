import React from 'react'

function MealPlans({ mealPlans, recipes, onGenerateShoppingList }) {
  const mealIcons = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🌙'
  }

  const mealLabels = {
    breakfast: '早餐',
    lunch: '午餐',
    dinner: '晚餐'
  }

  if (!mealPlans || mealPlans.length === 0) {
    return (
      <div className="section">
        <h2>📅 每周饮食计划</h2>
        <div className="empty-state">
          <div className="empty-state-icon">📅</div>
          <p>暂无饮食计划</p>
        </div>
      </div>
    )
  }

  return (
    <div className="section">
      <h2>📅 每周饮食计划</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {mealPlans.map(plan => (
          <div 
            key={plan.id}
            style={{
              background: '#f8f9fa',
              borderRadius: '15px',
              padding: '25px'
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'flex-start',
              marginBottom: '20px'
            }}>
              <div>
                <h3 style={{ color: '#333', marginBottom: '8px' }}>{plan.name}</h3>
                <p style={{ color: '#666', margin: 0 }}>{plan.description}</p>
                <p style={{ color: '#667eea', marginTop: '8px', fontWeight: '600' }}>
                  目标热量：{plan.targetCalories} kcal/天
                </p>
              </div>
              <button
                className="calculate-btn"
                onClick={() => onGenerateShoppingList(plan.id)}
                style={{
                  padding: '10px 20px',
                  background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}
              >
                🛒 生成一周购物清单
              </button>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '15px'
            }}>
              {Object.entries(plan.plan).map(([day, meals]) => (
                <div 
                  key={day}
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '15px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <h4 style={{ 
                    color: '#667eea', 
                    marginBottom: '15px',
                    textAlign: 'center',
                    paddingBottom: '10px',
                    borderBottom: '2px solid #e9ecef'
                  }}>
                    {day}
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {Object.entries(meals).map(([mealType, meal]) => (
                      <div key={mealType} style={{
                        padding: '10px',
                        background: '#f8f9fa',
                        borderRadius: '8px'
                      }}>
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px',
                          marginBottom: '5px'
                        }}>
                          <span>{mealIcons[mealType]}</span>
                          <span style={{ 
                            fontSize: '0.85rem', 
                            color: '#666',
                            fontWeight: '600'
                          }}>
                            {mealLabels[mealType]}
                          </span>
                        </div>
                        <p style={{ 
                          margin: 0, 
                          fontSize: '0.95rem', 
                          color: '#333',
                          fontWeight: '500'
                        }}>
                          {meal.name}
                        </p>
                        <p style={{ 
                          margin: 0, 
                          fontSize: '0.8rem', 
                          color: '#999' 
                        }}>
                          {meal.servings}人份
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MealPlans
