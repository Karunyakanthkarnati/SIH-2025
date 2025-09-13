import React, { useEffect, useRef, useState } from 'react';

const Dashboard = ({ t }) => {
  const reports = JSON.parse(localStorage.getItem('reports')) || [];
  const canvasRef = useRef(null);
  const [allocationStatus, setAllocationStatus] = useState('Pending');
  const [highRiskAreas, setHighRiskAreas] = useState([]);

  // Simulate resource allocation
  const allocateResources = () => {
    const highRisk = reports.filter(r => r.riskLevel === 'high').map(r => r.location);
    if (highRisk.length > 0) {
      setHighRiskAreas(highRisk);
      setAllocationStatus(`Allocated to: ${highRisk.join(', ')}`);
      alert(`Resources allocated to high-risk areas: ${highRisk.join(', ')}`);
    } else {
      setAllocationStatus('No high-risk areas detected.');
      alert('No high-risk areas to allocate resources to.');
    }
  };

  // Dynamic trend chart based on number of cases over time
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sort reports by timestamp and get cases
      const sortedReports = reports.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      const casesOverTime = sortedReports.map(r => r.numCases);
      const timestamps = sortedReports.map(r => new Date(r.timestamp).getTime());
      if (casesOverTime.length > 0) {
        const maxCases = Math.max(...casesOverTime);
        const step = canvas.width / (casesOverTime.length - 1 || 1);
        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        casesOverTime.forEach((cases, index) => {
          const x = index * step;
          const y = canvas.height - (cases / maxCases) * canvas.height;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Add data points
        ctx.fillStyle = '#dc3545';
        casesOverTime.forEach((cases, index) => {
          const x = index * step;
          const y = canvas.height - (cases / maxCases) * canvas.height;
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.fillText('No data available', 100, 100);
      }
    }
  }, [reports]);

  return (
    <section className="active">
      <h2>{t.dashboard}</h2>
      <div className="dashboard-grid">
        <div className="card">
          <h3>{t.hotspots}</h3>
          <div className="hotspot-map">Simulated Map: Red dots in NER villages</div>
          <ul>
            {reports.slice(-3).map(r => (
              <li key={r.id}>{r.location} - {r.riskLevel}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>{t.recentReports}</h3>
          <ul>
            {reports.slice(-5).map(r => (
              <li key={r.id}>{r.numCases} cases in {r.location}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>{t.resources}</h3>
          <button onClick={allocateResources}>{t.allocate}</button>
          <p>Status: {allocationStatus}</p>
          {highRiskAreas.length > 0 && (
            <ul>
              {highRiskAreas.map((area, index) => (
                <li key={index}>{area}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h3>{t.trends}</h3>
          <canvas ref={canvasRef} className="trend-chart" width="300" height="150"></canvas>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;