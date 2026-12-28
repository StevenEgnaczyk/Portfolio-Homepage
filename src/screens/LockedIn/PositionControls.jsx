import React from 'react';
import './PositionControls.css';
import { BsCursor } from 'react-icons/bs';

const PositionControls = ({ onReset }) => (
  <button type="button" className="controls-container" onClick={onReset} aria-label="Reset camera" title="Reset camera">
    <BsCursor className="center-icon" aria-hidden="true" />
  </button>
);

export default PositionControls;
