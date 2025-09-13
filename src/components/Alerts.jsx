import React, { useEffect, useState } from 'react';

const Alerts = ({ t }) => {
  const [alerts, setAlerts] = useState(JSON.parse(localStorage.getItem('alerts')) || []);

  useEffect(() => {
    // Simulate real-time alerts
    const interval = setInterval(() => {
      const newAlert = { id: Date.now(), message: `New outbreak risk in Village X - ${Math.random() > 0.5 ? 'High' : 'Medium'}` };
      setAlerts(prev => [...prev, newAlert]);
      localStorage.setItem('alerts', JSON.stringify([...alerts, newAlert]));
    }, 10000); // Every 10s for demo
    return () => clearInterval(interval);
  }, [alerts]);

  return (
    <section className="active">
      <h2>{t.realTimeAlerts}</h2>
      <div>
        {alerts.map(alert => (
          <div key={alert.id} className={`alert ${alert.message.includes('High') ? 'high-risk' : ''}`}>
            {alert.message}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Alerts;