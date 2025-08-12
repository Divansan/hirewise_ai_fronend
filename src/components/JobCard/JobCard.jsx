import React from "react";

function JobCard({ title, company, location }) {
  return (
    <div className="card shadow-sm my-3">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{company}</p>
        <p className="card-text text-muted">{location}</p>
        <button className="btn btn-primary">Apply</button>
      </div>
    </div>
  );
}

export default JobCard;
