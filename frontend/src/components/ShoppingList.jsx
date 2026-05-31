import React, { useState } from 'react'

function ShoppingList({ shoppingList }) {
  const [checkedItems, setCheckedItems] = useState({})

  const toggleItem = (itemName) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemName]: !prev[itemName]
    }))
  }

  if (!shoppingList || !shoppingList.items) {
    return (
      <div className="section">
        <h2>🛒 购物清单</h2>
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <p>暂无购物清单，请先选择菜谱并生成购物清单</p>
        </div>
      </div>
    )
  }

  const checkedCount = Object.values(checkedItems).filter(Boolean).length
  const totalCount = shoppingList.items.length

  return (
    <div className="section">
      <h2>🛒 购物清单</h2>
      
      <div style={{ 
        marginBottom: '20px', 
        padding: '15px', 
        background: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <p style={{ margin: 0, color: '#666' }}>
          已完成：<strong style={{ color: '#667eea' }}>{checkedCount}</strong> / {totalCount} 项
        </p>
        <div style={{
          width: '100%',
          height: '8px',
          background: '#e9ecef',
          borderRadius: '4px',
          marginTop: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${(checkedCount / totalCount) * 100}%`,
            height: '100%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '4px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      {shoppingList.categorized && Object.entries(shoppingList.categorized).map(([category, items]) => (
        <div key={category} style={{ marginBottom: '25px' }}>
          <h3 style={{ 
            color: '#333', 
            marginBottom: '15px', 
            paddingBottom: '10px',
            borderBottom: '2px solid #667eea',
            display: 'inline-block'
          }}>
            {category} ({items.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {items.map(item => (
              <div 
                key={item.name}
                onClick={() => toggleItem(item.name)}
                style={{
                  padding: '15px',
                  background: checkedItems[item.name] ? '#d4edda' : '#f8f9fa',
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  textDecoration: checkedItems[item.name] ? 'line-through' : 'none',
                  opacity: checkedItems[item.name] ? 0.7 : 1,
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    border: '2px solid #667eea',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: checkedItems[item.name] ? '#667eea' : 'transparent',
                    color: checkedItems[item.name] ? 'white' : 'transparent',
                    fontWeight: 'bold'
                  }}>
                    ✓
                  </div>
                  <span style={{ fontSize: '1rem', color: '#333' }}>{item.name}</span>
                </div>
                <span style={{ 
                  fontSize: '1rem', 
                  color: '#667eea', 
                  fontWeight: '600' 
                }}>
                  {item.quantity} {item.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {!shoppingList.categorized && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {shoppingList.items.map(item => (
            <div 
              key={item.name}
              onClick={() => toggleItem(item.name)}
              style={{
                padding: '15px',
                background: checkedItems[item.name] ? '#d4edda' : '#f8f9fa',
                borderRadius: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
                textDecoration: checkedItems[item.name] ? 'line-through' : 'none',
                opacity: checkedItems[item.name] ? 0.7 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  border: '2px solid #667eea',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: checkedItems[item.name] ? '#667eea' : 'transparent',
                  color: checkedItems[item.name] ? 'white' : 'transparent',
                  fontWeight: 'bold'
                }}>
                  ✓
                </div>
                <span style={{ fontSize: '1rem', color: '#333' }}>{item.name}</span>
              </div>
              <span style={{ 
                fontSize: '1rem', 
                color: '#667eea', 
                fontWeight: '600' 
              }}>
                {item.quantity} {item.unit}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ShoppingList
