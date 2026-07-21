# GATE 2027 Tracker Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A frontend-only React application to track GATE 2027 CS exam syllabus progress with a Teenage Engineering aesthetic.

**Architecture:** React (Vite) for state and UI. Vanilla CSS for strict aesthetic control. LocalStorage for persistence.

**Tech Stack:** React, Vite, Vitest, Vanilla CSS.

## Global Constraints

*   Use pure Vanilla CSS, no Tailwind or component libraries.
*   Application must be deployable to Cloudflare Pages as a static site.
*   Data must be saved via LocalStorage and manual JSON export/import.
*   "Teenage Engineering" styling (OP-1 vibe): dark grey background, bright distinct section colors, mechanical interaction feel.

---

### Task 1: Project Initialization & Test Setup

**Files:**
- Create: `package.json`, `vite.config.js`, `vitest.config.js`
- Create: `src/main.jsx`, `src/App.jsx`, `src/index.css`
- Create: `tests/setup.js`, `tests/App.test.jsx`

**Interfaces:**
- Consumes: N/A
- Produces: Working React + Vite development environment with Vitest testing.

- [ ] **Step 1: Scaffold Vite App & Install Dependencies**

```bash
npx -y create-vite@latest . --template react
npm install
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Configure Vitest**

Modify `vite.config.js` to include test environment:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
  }
})
```

Create `tests/setup.js`:
```javascript
import '@testing-library/jest-dom';
```

- [ ] **Step 3: Write initial failing test**

Create `tests/App.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react';
import App from '../src/App';
import { test, expect } from 'vitest';

test('renders GATE tracker title', () => {
  render(<App />);
  expect(screen.getByText(/GATE 2027 Tracker/i)).toBeInTheDocument();
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npm run test -- --run`
Expected: FAIL, "GATE 2027 Tracker" not found.

- [ ] **Step 5: Write minimal implementation**

Modify `src/App.jsx`:
```jsx
import './index.css';

function App() {
  return (
    <div className="app-container">
      <h1>GATE 2027 Tracker</h1>
    </div>
  )
}
export default App;
```

Modify `src/index.css` to add baseline TE aesthetic:
```css
:root {
  --bg-dark: #1e1e1e;
  --text-main: #f0f0f0;
  --font-mono: 'Courier New', Courier, monospace;
  --font-sans: 'Inter', sans-serif;
}
body {
  background-color: var(--bg-dark);
  color: var(--text-main);
  font-family: var(--font-sans);
  margin: 0;
  padding: 20px;
}
.app-container {
  max-width: 800px;
  margin: 0 auto;
}
```

- [ ] **Step 6: Run test to verify it passes**

Run: `npm run test -- --run`
Expected: PASS

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "chore: initialize vite react app with vitest"
```

---

### Task 2: Syllabus Data Structure & Core Logic Hook

**Files:**
- Create: `src/data/syllabus.json`
- Create: `src/hooks/useProgress.js`
- Create: `tests/useProgress.test.jsx`

**Interfaces:**
- Consumes: syllabus.json
- Produces: `useProgress` hook returning `{ completedItems, toggleItem, stats: { total, completed, velocity, daysLeft } }`

- [ ] **Step 1: Create syllabus JSON**

Create `src/data/syllabus.json` (partial example to save space, but script will generate full):
```json
{
  "sections": [
    {
      "id": "s1",
      "title": "Engineering Mathematics",
      "color": "#3b82f6",
      "topics": [
        {"id": "t1-1", "title": "Discrete Mathematics"},
        {"id": "t1-2", "title": "Linear Algebra"}
      ]
    }
  ]
}
```

- [ ] **Step 2: Write failing test for hook**

Create `tests/useProgress.test.jsx`:
```jsx
import { renderHook, act } from '@testing-library/react';
import { useProgress } from '../src/hooks/useProgress';
import { test, expect, vi } from 'vitest';

test('toggles item and calculates stats', () => {
  // Mock date to July 22, 2026
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-07-22T00:00:00Z'));
  
  const { result } = renderHook(() => useProgress());
  
  expect(result.current.completedItems).toEqual([]);
  expect(result.current.stats.daysLeft).toBe(162);
  
  act(() => {
    result.current.toggleItem('t1-1');
  });
  
  expect(result.current.completedItems).toContain('t1-1');
  
  vi.useRealTimers();
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm run test -- --run`
Expected: FAIL

- [ ] **Step 4: Implement useProgress hook**

Create `src/hooks/useProgress.js`:
```javascript
import { useState, useEffect, useMemo } from 'react';
import syllabusData from '../data/syllabus.json';

const TARGET_DATE = new Date('2026-12-31T23:59:59Z');

export function useProgress() {
  const [completedItems, setCompletedItems] = useState(() => {
    const saved = localStorage.getItem('gate_progress');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('gate_progress', JSON.stringify(completedItems));
  }, [completedItems]);

  const toggleItem = (id) => {
    setCompletedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const stats = useMemo(() => {
    let total = 0;
    syllabusData.sections.forEach(s => total += s.topics.length);
    const completed = completedItems.length;
    const remainingTopics = total - completed;
    
    const now = new Date();
    const daysLeft = Math.max(0, Math.ceil((TARGET_DATE - now) / (1000 * 60 * 60 * 24)));
    const weeksLeft = daysLeft / 7;
    
    const velocity = weeksLeft > 0 ? (remainingTopics / weeksLeft).toFixed(1) : 0;
    
    return { total, completed, daysLeft, velocity };
  }, [completedItems]);

  return { completedItems, toggleItem, stats };
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test -- --run`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/data/ tests/ src/hooks/
git commit -m "feat: add useProgress hook and syllabus data"
```

---

### Task 3: Dashboard & Velocity Monitor UI

**Files:**
- Create: `src/components/Dashboard.jsx`
- Modify: `src/App.jsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `stats` object from `useProgress`

- [ ] **Step 1: Write dashboard test**

Create `tests/Dashboard.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react';
import { Dashboard } from '../src/components/Dashboard';
import { test, expect } from 'vitest';

test('displays velocity and progress', () => {
  const stats = { total: 50, completed: 10, velocity: '2.5', daysLeft: 100 };
  render(<Dashboard stats={stats} />);
  expect(screen.getByText(/TARGET: 2.5 TOPICS \/ WEEK/i)).toBeInTheDocument();
  expect(screen.getByText(/20%/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Implement Dashboard**

Create `src/components/Dashboard.jsx`:
```jsx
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
        <span className="label">TARGET:</span> 
        <span className="value">{stats.velocity} TOPICS / WEEK</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Add CSS for TE Dashboard**

Add to `src/index.css`:
```css
.dashboard {
  background: #2a2a2a;
  padding: 20px;
  border-radius: 8px;
  border: 2px solid #444;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);
  margin-bottom: 30px;
}
.tape-reel { display: flex; align-items: center; gap: 15px; flex: 1;}
.progress-bar-container {
  flex: 1; height: 24px; background: #111; border: 2px solid #555;
  border-radius: 12px; overflow: hidden;
}
.progress-bar-fill { height: 100%; background: #fff; transition: width 0.3s; }
.percentage-display { font-family: var(--font-mono); font-size: 1.5rem; font-weight: bold; color: #fff; width: 60px;}
.velocity-monitor {
  font-family: var(--font-mono); font-size: 1.2rem;
  padding: 10px 15px; border-radius: 4px; border: 2px solid #000;
}
.velocity-monitor.good { background: #10b981; color: #000; }
.velocity-monitor.warning { background: #f59e0b; color: #000; }
```

- [ ] **Step 4: Integrate in App.jsx**

Update `src/App.jsx`:
```jsx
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
```

- [ ] **Step 5: Run tests and commit**

Run: `npm run test -- --run`
```bash
git add .
git commit -m "feat: add dashboard component"
```

---

### Task 4: Syllabus Tracks & Mechanical Toggles

**Files:**
- Create: `src/components/SyllabusTrack.jsx`
- Modify: `src/App.jsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `syllabusData`, `completedItems`, `toggleItem`

- [ ] **Step 1: Write SyllabusTrack test**

Create `tests/SyllabusTrack.test.jsx`:
```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { SyllabusTrack } from '../src/components/SyllabusTrack';
import { test, expect, vi } from 'vitest';

test('renders section and calls toggle on click', () => {
  const section = {
    title: "Math", color: "#f00", topics: [{id: 't1', title: 'Logic'}]
  };
  const toggle = vi.fn();
  render(<SyllabusTrack section={section} completedItems={[]} onToggle={toggle} />);
  
  const btn = screen.getByRole('button', { name: /Logic/i });
  fireEvent.click(btn);
  expect(toggle).toHaveBeenCalledWith('t1');
});
```

- [ ] **Step 2: Implement SyllabusTrack**

Create `src/components/SyllabusTrack.jsx`:
```jsx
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
```

- [ ] **Step 3: Add TE Mechanical Button CSS**

Add to `src/index.css`:
```css
.syllabus-track { margin-bottom: 25px; }
.syllabus-track h2 { 
  border-left: 8px solid; padding-left: 10px; margin-bottom: 15px; 
  font-size: 1.4rem; text-transform: uppercase; letter-spacing: 1px;
}
.topics-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px; }
.topic-btn {
  background: #333; color: #fff;
  border: 2px solid #555;
  border-bottom: 6px solid var(--btn-color);
  border-radius: 6px; padding: 12px;
  font-family: var(--font-sans); font-weight: bold; text-align: left;
  cursor: pointer; transition: all 0.1s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.3);
}
.topic-btn:active {
  transform: translateY(4px);
  border-bottom-width: 2px;
  box-shadow: 0 0px 2px rgba(0,0,0,0.3);
}
.topic-btn.completed {
  opacity: 0.5;
  background: #222;
  border-bottom-color: #555;
  border-bottom-width: 2px;
  transform: translateY(4px);
  box-shadow: none;
}
```

- [ ] **Step 4: Integrate in App**

Update `src/App.jsx`:
```jsx
import { useProgress } from './hooks/useProgress';
import { Dashboard } from './components/Dashboard';
import { SyllabusTrack } from './components/SyllabusTrack';
import syllabusData from './data/syllabus.json';

function App() {
  const { stats, completedItems, toggleItem } = useProgress();
  return (
    <div className="app-container">
      <h1>GATE 2027 Tracker</h1>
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
```

- [ ] **Step 5: Run tests and commit**

Run: `npm run test -- --run`
```bash
git add .
git commit -m "feat: add syllabus tracks and mechanical buttons"
```

---

### Task 5: Export / Import Data Ports

**Files:**
- Create: `src/components/DataPorts.jsx`
- Modify: `src/App.jsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `completedItems` from `useProgress`

- [ ] **Step 1: Implement DataPorts component**

Create `src/components/DataPorts.jsx`:
```jsx
import { useRef } from 'react';

export function DataPorts({ completedItems }) {
  const fileRef = useRef(null);

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(completedItems));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "gate_2027_progress.json");
    dlAnchorElem.click();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (Array.isArray(data)) {
          localStorage.setItem('gate_progress', JSON.stringify(data));
          window.location.reload();
        }
      } catch (err) {
        alert("Invalid file format");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="data-ports">
      <button className="port-btn export" onClick={handleExport}>EXPORT_DATA</button>
      <button className="port-btn import" onClick={() => fileRef.current.click()}>IMPORT_DATA</button>
      <input type="file" ref={fileRef} style={{ display: 'none' }} accept=".json" onChange={handleImport} />
    </div>
  );
}
```

- [ ] **Step 2: Add CSS for DataPorts**

Add to `src/index.css`:
```css
.data-ports {
  display: flex; gap: 10px; margin-bottom: 20px; justify-content: flex-end;
}
.port-btn {
  background: #222; color: #aaa;
  border: 2px solid #444; border-radius: 4px;
  padding: 8px 12px; font-family: var(--font-mono);
  font-size: 0.9rem; font-weight: bold; cursor: pointer;
}
.port-btn:hover { background: #333; color: #fff; }
```

- [ ] **Step 3: Integrate into App.jsx**

Update `src/App.jsx` to render `<DataPorts completedItems={completedItems} />` directly under the `<h1>`.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "feat: add import and export data ports"
```
