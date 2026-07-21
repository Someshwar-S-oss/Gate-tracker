import './index.css';
import { useProgress } from './hooks/useProgress';
import { Dashboard } from './components/Dashboard';
import { SyllabusTrack } from './components/SyllabusTrack';
import { DataPorts } from './components/DataPorts';
import syllabusData from './data/syllabus.json';

function App() {
  const { stats, completedItems, toggleItem } = useProgress();
  return (
    <div className="app-container">
      <h1>GATE 2027 Tracker</h1>
      <DataPorts completedItems={completedItems} />
      <Dashboard stats={stats} />
      {syllabusData.sections.map(section => (
        <SyllabusTrack 
          key={section.id} 
          section={section} 
          completedItems={completedItems} 
          onToggle={toggleItem} 
        />
      ))}
    </div>
  )
}
export default App;
