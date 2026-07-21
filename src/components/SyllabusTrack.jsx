export function SyllabusTrack({ section, completedItems, onToggle }) {
  return (
    <div className="syllabus-track">
      <h2 style={{ borderLeftColor: section.color }}>{section.title}</h2>
      <div className="topics-grid">
        {section.topics.map(topic => {
          const isDone = completedItems.includes(topic.id);
          return (
            <button 
              key={topic.id}
              className={`topic-btn ${isDone ? 'completed' : ''}`}
              style={{ '--btn-color': section.color }}
              onClick={() => onToggle(topic.id)}
            >
              {topic.title}
            </button>
          )
        })}
      </div>
    </div>
  );
}
