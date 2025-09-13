import React, { useState } from 'react';

const DataCollection = ({ t }) => {
  const [symptoms, setSymptoms] = useState([]);
  const [numCases, setNumCases] = useState(0);
  const [location, setLocation] = useState('');
  const [ph, setPh] = useState(7);
  const [turbidity, setTurbidity] = useState(5);
  const [bacteria, setBacteria] = useState('Low');
  const [showPrediction, setShowPrediction] = useState(false);
  const [riskLevel, setRiskLevel] = useState('medium');
  const [predText, setPredText] = useState('');

  const handleSymptomChange = (symptom) => {
    setSymptoms(prev => 
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate AI
    const totalRisk = symptoms.length + (ph < 6.5 || ph > 8.5 ? 1 : 0) + (turbidity > 20 ? 1 : 0) + (bacteria === 'High' ? 2 : bacteria === 'Medium' ? 1 : 0);
    let level = 'low';
    let text = '';
    if (totalRisk > 5) {
      level = 'high';
      text = t.predHigh;
    } else if (totalRisk > 2) {
      level = 'medium';
      text = t.predMedium;
    } else {
      level = 'low';
      text = t.predLow;
    }
    setRiskLevel(level);
    setPredText(text);
    setShowPrediction(true);

    // Save to localStorage (offline)
    const reports = JSON.parse(localStorage.getItem('reports')) || [];
    reports.push({ id: Date.now(), location, symptoms, numCases, ph, turbidity, bacteria, riskLevel: level });
    localStorage.setItem('reports', JSON.stringify(reports));
  };

  return (
    <section className="active">
      <h2>{t.reportHealth}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t.location}:</label>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>{t.symptoms}:</label>
          <div className="symptoms-grid">
            {['diarrhea', 'cholera', 'typhoid', 'hepatitis', 'fever', 'vomiting'].map(sym => (
              <div key={sym} className="symptom-checkbox">
                <input type="checkbox" id={sym} checked={symptoms.includes(sym)} onChange={() => handleSymptomChange(sym)} />
                <label htmlFor={sym}>{sym.charAt(0).toUpperCase() + sym.slice(1)}</label>
              </div>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label>{t.numCases}:</label>
          <input type="number" min="0" value={numCases} onChange={(e) => setNumCases(parseInt(e.target.value))} required />
        </div>
        <h3>{t.waterQuality} (Simulated)</h3>
        <div className="water-meters">
          <div className="meter">
            <label>{t.ph}</label>
            <div className="meter-value">{ph}</div>
            <input type="range" min="0" max="14" value={ph} onChange={(e) => setPh(parseFloat(e.target.value))} />
          </div>
          <div className="meter">
            <label>{t.turbidity}</label>
            <div className="meter-value">{turbidity}</div>
            <input type="range" min="0" max="100" value={turbidity} onChange={(e) => setTurbidity(parseFloat(e.target.value))} />
          </div>
          <div className="meter">
            <label>{t.bacteria}</label>
            <div className="meter-value">{bacteria}</div>
            <select value={bacteria} onChange={(e) => setBacteria(e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
        </div>
        <button type="submit">{t.submit}</button>
      </form>
      {showPrediction && (
        <div className="prediction">
          <h3>AI Outbreak Prediction</h3>
          <div className={`risk-level ${riskLevel}`}>{t[`${riskLevel}Risk`]}</div>
          <p>{predText}</p>
        </div>
      )}
    </section>
  );
};

export default DataCollection;