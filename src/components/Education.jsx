import React from 'react';

const Education = ({ t }) => {
  return (
    <section className="active">
      <h2>{t.education}</h2>
      <div className="module">
        <h3>{t.hygieneTips}</h3>
        <p>{t.hygiene}</p>
      </div>
      <div className="module">
        <h3>{t.diseasePrev}</h3>
        <p>{t.prevention}</p>
      </div>
      <div className="module">
        <h3>{t.safeWater}</h3>
        <p>{t.waterTips}</p>
      </div>
    </section>
  );
};

export default Education;