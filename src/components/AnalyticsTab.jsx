import { useEffect, useState } from 'react';

export default function AnalyticsTab() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(r => r.json())
      .then(data => { setStats(data); setLoading(false); });
  }, []);

  if (loading) return <div className="card">Loading...</div>;

  return (
    <div>
      <div className="card">
        <h2 className="card-title">📊 Overview</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(150px,1fr))', gap:16}}>
          <StatBox label="Total Tweets" value={stats.totalTweets} />
          <StatBox label="Scheduled" value={stats.scheduledTweets} />
          <StatBox label="Posted Today" value={stats.postedToday} />
          <StatBox label="Engagement Rate" value={stats.engagementRate + '%'} />
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">🕒 Recent Activity</h2>
        {stats.recentActivity.map((a,i) => (
          <div key={i} className="item">
            <div className="content">
              <span style={{textTransform:'capitalize'}}>{a.action}</span> — {a.target}
            </div>
            <div className="meta">{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatBox({label, value}) {
  return (
    <div style={{textAlign:'center', padding:16, background:'#111', borderRadius:8}}>
      <div style={{fontSize:32, fontWeight:'bold', color:'var(--primary)'}}>{value}</div>
      <div style={{color:'var(--muted)', fontSize:12}}>{label}</div>
    </div>
  );
}
