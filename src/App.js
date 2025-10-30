import React, { useState } from 'react';
import ReactFlow, { Background, Controls, useNodesState, useEdgesState, useReactFlow, ReactFlowProvider } from 'reactflow';
import 'reactflow/dist/style.css';

import { jsonToFlow } from './utils/json-parser';
import { getLayoutedElements } from './utils/layout';
import './App.css';

const sampleJson = `{
  "user": { 
    "id": 1, 
    "name": "prabhakar ejjagani", 
    "address": { 
      "city": "Hyderabad", 
      "country": "India" 
    }, 
    "items": [ 
      { "name": "Volleyball" }, 
      { "name": "cricket" } 
    ] 
  }
}`;

function App() {
  const [jsonInput, setJsonInput] = useState(sampleJson);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [searchInput, setSearchInput] = useState('$.user.address.city');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { setCenter } = useReactFlow();

  const handleVisualize = () => {
    if (!jsonInput.trim()) {
      alert("JSON input cannot be empty.");
      return;
    }
    try {
      const parsedJson = JSON.parse(jsonInput);
      const { nodes: initialNodes, edges: initialEdges } = jsonToFlow(parsedJson);
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(initialNodes, initialEdges);
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    } catch (error) {
      alert("Invalid JSON format!");
      console.error("JSON parsing error:", error);
    }
  };

  const handleSearch = () => {
    const targetPath = searchInput.trim();
    if (!targetPath) return;

    let foundNode = null;

    const newNodes = nodes.map(node => {
      const originalColor = node.data.type === 'object' ? '#ADD8E6' : node.data.type === 'array' ? '#90EE90' : '#FFA07A';
      node.style = { ...node.style, backgroundColor: originalColor };
      if (node.data.path === targetPath) {
        foundNode = node;
      }
      return node;
    });

    if (foundNode) {
      const highlightedNode = newNodes.find(n => n.id === foundNode.id);
      if (highlightedNode) {
        highlightedNode.style = { ...highlightedNode.style, backgroundColor: '#FFD700' }; // Gold for highlight
      }
      const { x, y } = foundNode.position;
      setCenter(x, y, { zoom: 1.2, duration: 800 });
      alert("Match found!");
    } else {
      alert("No match found.");
    }
    setNodes(newNodes);
  };

  return (
    <div className={`App ${isDarkMode ? 'dark' : ''}`}>
      <header className="App-header">
        <h1>JSON Tree Visualizer</h1>
      </header>
      <main>
        <div className="input-section">
          <p>Paste or type your JSON data</p>
          <textarea
            rows="25"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Paste or type your JSON data here..."
          />
          <button onClick={handleVisualize}>Generate Tree</button>
        </div>
        
        <div className="visualizer-section">
          <div className="top-controls">
            <div className="toggle-switch">
              <span>Dark/Light</span>
              <label className="switch">
                <input type="checkbox" checked={isDarkMode} onChange={() => setIsDarkMode(!isDarkMode)} />
                <span className="slider"></span>
              </label>
            </div>
            <div className="search-bar">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter JSON path (e.g., $.user.address.city)"
              />
              <button onClick={handleSearch}>Search</button>
            </div>
          </div>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
          >
            <Background color={isDarkMode ? '#444' : '#ddd'} />
            <Controls />
          </ReactFlow>
        </div>
      </main>
    </div>
  );
}


export default () => (
  <ReactFlowProvider>
    <App />
  </ReactFlowProvider>
);




