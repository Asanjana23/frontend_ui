import React from 'react';

const Container4 = ({ content }) => {
  return (
    <div className="container-box" id="categories">
      <h3>{content?.title}</h3>
      <div className="d-flex flex-wrap gap-3">
        {content?.categories?.map((cat, i) => (
          <span key={i} className="badge bg-primary p-2">{cat}</span>
        ))}
      </div>
    </div>
  );
};

export default Container4;
