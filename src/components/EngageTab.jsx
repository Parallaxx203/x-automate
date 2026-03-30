import { useState, useEffect } from 'react';

export default function EngageTab() {
  const [rules, setRules] = useState([
    { id: 1, type: 'like', keyword: '#OpenClaw', enabled: true },
    { id: 2, type: 'retweet', keyword: '@audifyx', enabled: true },
  ]);
  const [newKeyword, setNewKeyword] = useState('');
  const [newType, setNewType] = useState('like');

  async function saveRules() {
    await fetch('/api/engage/rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rules }),
    });
  }

  async function toggleRule(id) {
    const rule = rules.find(r => r.id === id);
    if (rule) {
      rule.enabled = !rule.enabled;
      setRules([...rules]);
      await saveRules();
    }
  }

  async function addRule() {
    if (!newKeyword.trim()) return;
    rules.push({ id: Date.now(), type: newType, keyword: newKeyword.trim(), enabled: true });
    setRules([...rules]);
    setNewKeyword('');
    await saveRules();
  }

  async function removeRule(id) {
    setRules(rules.filter(r => r.id !== id));
    await saveRules();
  }

  return (
    <div className="card">
      <h2 className="card-title">Engagement Rules</h2>
      <div style={{display:'flex', gap:8, marginBottom:16, flexWrap:'wrap'}}>
        <select value={newType} onChange={e=>setNewType(e.target.value)} style={{width:120, marginBottom:0}}>
          <option value="like">Like</option>
          <option value="retweet">Retweet</option>
          <option value="follow">Follow</option>
        </select>
        <input placeholder="Keyword or @handle" value={newKeyword} onChange={e=>setNewKeyword(e.target.value)} style={{flex:1, marginBottom:0}} />
        <button className="btn" onClick={addRule} disabled={!newKeyword.trim()}>Add</button>
      </div>

      {rules.map(rule => (
        <div key={rule.id} className="item">
          <div className="content">
            <strong>{rule.type.toUpperCase()}</strong> when containing <em>{rule.keyword}</em>
          </div>
          <div className="actions">
            <button className={`btn ${rule.enabled?'btn-primary':'btn-secondary'}`} style={{padding:'6px 12px',fontSize:12}} onClick={()=>toggleRule(rule.id)}>
              {rule.enabled?'ON':'OFF'}
            </button>
            <button className="btn btn-danger" style={{padding:'6px 12px'}} onClick={()=>removeRule(rule.id)}>×</button>
          </div>
        </div>
      ))}
    </div>
  );
}
