import React from 'react';

const RoleSelection = ({ t, onSetRole }) => {
  return (
    <section className="active">
      <div className="role-selection">
        <h2>{t.selectRole}</h2>
        <button className="role-btn" onClick={() => onSetRole('community')}>{t.community}</button>
        <button className="role-btn" onClick={() => onSetRole('official')}>{t.official}</button>
      </div>
    </section>
  );
};

export default RoleSelection;