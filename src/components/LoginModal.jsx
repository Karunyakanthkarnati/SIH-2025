import React, { useState } from 'react';

const LoginModal = ({ t, isLogin, onClose, onSwitch, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(username, password);
  };

  return (
    <div className="modal" style={{ display: 'block' }}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>{isLogin ? t.login : t.register}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.username}:</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>{t.password}:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit">{isLogin ? t.login : t.register}</button>
        </form>
        <p><a href="#" onClick={onSwitch}>{isLogin ? t.register : t.login}</a></p>
      </div>
    </div>
  );
};

export default LoginModal;