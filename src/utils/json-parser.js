

export const jsonToFlow = (json) => {
  const nodes = [];
  const edges = [];
  let nodeId = 0;

  
  const traverse = (obj, parentId = null, parentKey = null, path = '$') => {
    const currentId = `node-${nodeId++}`;
  
    const currentPath = parentKey ? (path === '$' ? `${path}.${parentKey}` : (parentKey.startsWith('[') ? `${path}${parentKey}` : `${path}.${parentKey}`)) : path;

   
    const createNode = (label, type, style) => {
      nodes.push({
        id: currentId,
        data: { label, path: currentPath, type }, // for Storing
        style: { ...style, border: '1px solid #555', padding: 10, borderRadius: '5px' },
      });
      if (parentId) {
        edges.push({ id: `edge-${parentId}-${currentId}`, source: parentId, target: currentId, type: 'smoothstep' });
      }
    };

    if (Array.isArray(obj)) {
      createNode(`${parentKey || 'array'} []`, 'array', { backgroundColor: '#90EE90' }); // Green
      obj.forEach((item, index) => {
        traverse(item, currentId, `[${index}]`, currentPath);
      });
    } else if (typeof obj === 'object' && obj !== null) {
      createNode(`${parentKey || 'object'} {}`, 'object', { backgroundColor: '#ADD8E6' }); // Blue
      Object.entries(obj).forEach(([key, value]) => {
        traverse(value, currentId, key, currentPath);
      });
    } else {
      createNode(`${parentKey}: ${JSON.stringify(obj)}`, 'primitive', { backgroundColor: '#FFA07A' }); // Orange
    }
  };

  traverse(json);
  return { nodes, edges };
};


