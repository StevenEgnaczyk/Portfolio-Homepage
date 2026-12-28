import React, { useRef, useCallback, useEffect, forwardRef, useImperativeHandle, useMemo, useState } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import { useGraphData } from './GraphDataContext';

const getViewport = () => ({ width: window.innerWidth, height: window.innerHeight });
const linkId = endpoint => typeof endpoint === 'object' ? endpoint.id : endpoint;

const FocusGraph = forwardRef(({ nodeClick }, ref) => {
  const fgRef = useRef();
  const { graphData, setGraphData } = useGraphData();
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [viewport, setViewport] = useState(getViewport);

  useEffect(() => {
    const resize = () => setViewport(getViewport());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const connectionCounts = useMemo(() => {
    const counts = new Map();
    for (const link of graphData?.links || []) {
      for (const id of [linkId(link.source), linkId(link.target)]) {
        counts.set(id, (counts.get(id) || 0) + 1);
      }
    }
    return counts;
  }, [graphData]);

  const handleClick = useCallback(node => {
    const distance = 40;
    const length = Math.hypot(node.x, node.y, node.z);
    if (fgRef.current && Number.isFinite(length)) {
      const position = length > 0
        ? { x: node.x * (1 + distance / length), y: node.y * (1 + distance / length), z: node.z * (1 + distance / length) }
        : { x: 0, y: 0, z: distance };
      fgRef.current.cameraPosition(position, node, 1200);
    }
    nodeClick(node);
  }, [nodeClick]);

  useImperativeHandle(ref, () => ({
    reset: () => fgRef.current?.zoomToFit(800, 40),
  }), []);

  useEffect(() => {
    if (graphData) return;

    const controller = new AbortController();
    setError('');
    fetch('/graphDataTemp.json', { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('Unable to load the network');
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data.nodes) || !Array.isArray(data.links)) {
          throw new Error('Invalid graph data');
        }
        if (!controller.signal.aborted) setGraphData(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('Unable to load the example network. Please retry.');
      });
    return () => controller.abort();
  }, [graphData, setGraphData, attempt]);

  if (error) {
    return <div className="graph-status" role="alert"><p>{error}</p><button className="btn btn-secondary" onClick={() => setAttempt(value => value + 1)}>Retry</button></div>;
  }
  if (!graphData) {
    return <div className="graph-status" role="status">Loading example network…</div>;
  }

  return (
    <ForceGraph3D
      ref={fgRef}
      graphData={graphData}
      width={viewport.width}
      height={viewport.height}
      nodeId="id"
      nodeAutoColorBy={node => connectionCounts.get(node.id) || 0}
      nodeLabel="name"
      showNavInfo={false}
      nodeOpacity={1}
      enableNodeDrag={false}
      nodeVal={node => Math.sqrt(node.size) / 2}
      onNodeClick={handleClick}
      linkWidth={link => link.thickness}
      linkOpacity={0.1}
      backgroundColor="black"
    />
  );
});

export default FocusGraph;
