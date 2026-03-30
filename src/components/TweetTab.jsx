import { useState } from 'react';

export default function TweetTab() {
  const [content, setContent] = useState('');
  const [scheduleAt, setScheduleAt] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const remaining = 280 - content.length;

  async function postTweet() {
    setLoading(true);
    setMsg('');
    try {
      const endpoint = scheduleAt ? '/api/tweets/schedule' : '/api/tweets/post';
      const body = { content };
      if (scheduleAt) body.scheduled_at = scheduleAt;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg('✅ ' + (scheduleAt ? 'Tweet scheduled!' : 'Tweet posted!'));
        setContent('');
        setScheduleAt('');
      } else {
        setMsg('❌ ' + data.error);
      }
    } catch (err) {
      setMsg('❌ Network error');
    }
    setLoading(false);
  }

  return (
    <div className="card">
      <h2 className="card-title">Compose Tweet</h2>
      <textarea rows={4} placeholder="What's happening?" value={content} onChange={e=>setContent(e.target.value)} maxLength={280} />
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <span style={{color: remaining<0 ? '#ef4444' : 'var(--muted)'}}>{remaining} characters left</span>
        <div style={{display:'flex', gap:8}}>
          <input type="datetime-local" value={scheduleAt} onChange={e=>setScheduleAt(e.target.value)} style={{width:200, marginBottom:0}} />
          <button className="btn" onClick={postTweet} disabled={loading || !content.trim()}>
            {loading ? 'Sending...' : scheduleAt ? 'Schedule' : 'Post Now'}
          </button>
        </div>
      </div>
      {msg && <p>{msg}</p>}
    </div>
  );
}
