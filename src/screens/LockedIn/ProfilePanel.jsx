import React from 'react';
import './ProfilePanel.css';
import { BsChevronDoubleLeft } from 'react-icons/bs';

const ProfilePanel = ({ node, closeProfile }) => (
    <div className="big-profile">
        <button type="button" className="popout-button" aria-label="Back to profile search" onClick={closeProfile}>
            <BsChevronDoubleLeft aria-hidden="true" />
        </button>
        <h2>{node.name}</h2>
        {node.company && <p>Company: {node.company}</p>}
        {node.position && <p>Position: {node.position}</p>}
        {node.connected_on && <p>Connected on: {node.connected_on}</p>}
        <p className="example-profile-note">Example profile (simulated personal details)</p>
    </div>
);

export default ProfilePanel;
