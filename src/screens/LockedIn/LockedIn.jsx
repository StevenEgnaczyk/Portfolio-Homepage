import './LockedIn.css';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import NavBarLeft from './NavBarLeft';
import FocusGraph from './FocusGraph';
import PositionControls from './PositionControls';

const LockedIn = () => {
  const [activeNode, setActiveNode] = useState(null);
  const graphRef = useRef();

  const handleResetCamera = () => {
    graphRef.current?.reset();
    setActiveNode(null);
  };

  return (
    <main className="lockedin-page">
      <FocusGraph nodeClick={setActiveNode} ref={graphRef} />
      <aside className="navbarleft" aria-label="Network profiles">
        <NavBarLeft activeNode={activeNode} clearActiveNode={() => setActiveNode(null)} />
      </aside>
      <div className="position-controls">
        <PositionControls onReset={handleResetCamera} />
      </div>
      <div className="lockedin-demo-meta">
        <Link className="btn btn-secondary" to="/">Back to portfolio</Link>
        <p>LockedIn · Example profiles</p>
      </div>
    </main>
  );
};

export default LockedIn;
