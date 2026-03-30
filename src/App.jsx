import { useState } from 'react';
import TweetTab from './components/TweetTab';
import ScheduleTab from './components/ScheduleTab';
import EngageTab from './components/EngageTab';
import AnalyticsTab from './components/AnalyticsTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('compose');

  return (
    <div>
      <header>
        <h1>🤖 X Automate</h1>
        <nav>
          <a href="https://x.com" target="_blank">Open X</a>
          <a href="/health">Status</a>
        </nav>
      </header>

      <div className="tabs">
        {['compose','schedule','engage','analytics'].map(tab => (
          <button key={tab} className={`tab ${activeTab===tab?'active':''}`} onClick={()=>setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase()+tab.slice(1)}
          </button>
        ))}
      </div>

      <main>
        {activeTab==='compose' && <TweetTab />}
        {activeTab==='schedule' && <ScheduleTab />}
        {activeTab==='engage' && <EngageTab />}
        {activeTab==='analytics' && <AnalyticsTab />}
      </main>
    </div>
  );
}
