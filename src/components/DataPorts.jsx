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
