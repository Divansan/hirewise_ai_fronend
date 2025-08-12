import React from 'react';

const SkillGapCard = ({ have = [], need = [] }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-title">Skill Summary</h6>
        <div className="row">
          <div className="col-md-6">
            <h6 className="text-success">Skills You Have</h6>
            <ul>
              {have.length === 0 ? <li>None detected</li> : have.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div className="col-md-6">
            <h6 className="text-danger">Skills To Learn</h6>
            <ul>
              {need.length === 0 ? <li>None</li> : need.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGapCard;
