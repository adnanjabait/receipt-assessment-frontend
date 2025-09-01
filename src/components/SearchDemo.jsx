import React, { useState } from 'react';

const SearchDemo = () => {
  const [searchValue, setSearchValue] = useState('');
  const [results, setResults] = useState([]);

  const mockData = [
    { id: 1, name: '山田 竜也', kana: 'ヤマダ タツヤ', birth: 'S58.11.22' },
    { id: 2, name: '佐藤 花子', kana: 'サトウ ハナコ', birth: 'H2.3.15' },
    { id: 3, name: '田中 次郎', kana: 'タナカ ジロウ', birth: 'S45.7.28' }
  ];

  const handleSearch = (value) => {
    setSearchValue(value);
    
    if (!value.trim()) {
      setResults([]);
      return;
    }

    const filtered = mockData.filter(item =>
      item.name.toLowerCase().includes(value.toLowerCase()) ||
      item.kana.toLowerCase().includes(value.toLowerCase()) ||
      item.birth.includes(value)
    );
    
    setResults(filtered);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h3>Search Functionality Demo</h3>
      <p>Search without page refresh - Try typing: 山田, ヤマダ, S58, etc.</p>
      
      <div style={{ 
        display: 'flex', 
        border: '1px solid #ACCCE0', 
        borderRadius: '24px', 
        padding: '8px 16px',
        background: '#FFF',
        marginBottom: '20px'
      }}>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="患者氏名、生年月日、ID"
          style={{
            border: 'none',
            outline: 'none',
            flex: 1,
            fontSize: '16px',
            fontFamily: 'BIZ UDPGothic'
          }}
        />
        {searchValue && (
          <button 
            onClick={() => handleSearch('')}
            style={{
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#ACCCE0'
            }}
          >
            ✕
          </button>
        )}
      </div>

      <div>
        <h4>Search Results ({results.length})</h4>
        {results.length === 0 && searchValue && (
          <div style={{ 
            padding: '20px', 
            textAlign: 'center', 
            color: '#C9D3DE',
            border: '2px dashed #C9D3DE',
            borderRadius: '8px'
          }}>
            検索結果が見つかりません
          </div>
        )}
        {results.map(item => (
          <div key={item.id} style={{
            padding: '12px',
            border: '1px solid #D8E4E9',
            borderRadius: '8px',
            marginBottom: '8px',
            background: '#F2F8FF'
          }}>
            <div style={{ fontWeight: '700', fontSize: '18px' }}>{item.name}</div>
            <div style={{ fontSize: '14px', color: '#666' }}>{item.kana}</div>
            <div style={{ fontSize: '16px' }}>{item.birth}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchDemo;
