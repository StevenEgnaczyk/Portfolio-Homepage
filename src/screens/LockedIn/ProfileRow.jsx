import React from 'react';
import './ProfileRow.css';

const ProfileRow = ({ name, company, position, openProfile }) => (
    <button type="button" className="profile-row" onClick={openProfile}>
        <span className="user-text">
            <span className="linkedTitle">{name}</span>
            {company && <span>Company: {company}</span>}
            {position && <span>Position: {position}</span>}
        </span>
    </button>
);

export default ProfileRow;
