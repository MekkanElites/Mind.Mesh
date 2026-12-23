import React, { useState, useEffect } from 'react';

export default function MindMesh() {
  const [nodes, setNodes] = useState(() => {
    const saved = localStorage.getItem('mm_nodes');
    return saved ? JSON.parse(saved) : [{ id: '1', title: 'Mekkan's Elites Ops', status: 'Urgent', x: 100, y: 100 }];
  });

  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('mm_nodes', JSON.stringify(nodes));
  }, [nodes]);

  const addNode = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newNode = {
      id: Date.now().toString(),
      title: input,
      status: 'Ready',
      x: Math.random() * 300,
      y: Math.random() * 300,
    };
    setNodes([...nodes, newNode]);
    setInput('');
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '1rem', background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
        <h1>Mind Mesh</h1>
      </header>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {nodes.map(node => (
          <div
            key={node.id}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              padding: '1rem',
              background: '#fff',
              border: '1px solid #ccc',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <h3>{node.title}</h3>
            <span style={{ fontSize: '0.8rem', color: '#666' }}>{node.status}</span>
          </div>
        ))}
      </div>

      <form onSubmit={addNode} style={{ padding: '1rem', background: '#fff', borderTop: '1px solid #ddd' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Capture note, dispatch, or task..."
          style={{ width: '80%', padding: '0.5rem', marginRight: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Add</button>
      </form>
    </div>
  );
}
