import { useEffect, useState } from 'react';

export default function ScheduleTab() {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchScheduled() {
    const res = await fetch('/api/schedule');
    if (res.ok) {
      const data = await res.json();
      setTweets(data.tweets);
    }
    setLoading(false);
  }

  async function deleteTweet(id) {
    if (!confirm('Delete?')) return;
    const res = await fetch('/api/schedule/' + id, { method: 'DELETE' });
    if (res.ok) setTweets(tweets.filter(t => t.id !== id));
  }

  useEffect(() => { fetchScheduled(); }, []);

  if (loading) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <h2 className="card-title">Scheduled Tweets</h2>
      {tweets.length===0 ? <p style={{color:'var(--muted)'}}>None scheduled.</p> : (
        tweets.map(t => (
          <div key={t.id} className="item">
            <div className="content">
              <p>{t.content}</p>
              <div className="meta">📅 {new Date(t.scheduled_at).toLocaleString()} · {t.status}</div>
            </div>
            <div className="actions">
              <button className="btn btn-danger" onClick={()=>deleteTweet(t.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
