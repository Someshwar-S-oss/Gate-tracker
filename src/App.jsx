import './index.css';
import { useProgress } from './hooks/useProgress';
import { Dashboard } from './components/Dashboard';

function App() {
  const { stats } = useProgress();
  return (
    <div className="app-container">
      <h1>GATE 2027 Tracker</h1>
      <Dashboard stats={stats} />
    </div>
  )
}

export default App;

