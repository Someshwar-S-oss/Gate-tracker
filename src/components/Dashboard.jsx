export function Dashboard({ stats }) {
  const percentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const isBehind = stats.velocity > 3.0; // Arbitrary threshold for orange warning

  return (
    <div className="dashboard">
      <div className="tape-reel">
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
        </div>
        <div className="percentage-display">{percentage}%</div>
      </div>
      
      <div className={`velocity-monitor ${isBehind ? 'warning' : 'good'}`}>
        TARGET: {stats.velocity} TOPICS / WEEK
      </div>
    </div>
  );
}
