import React from 'react';

const Container2 = ({ content }) => {
  return (
    <div className="container-box" id="about">
      <h3>{content?.title}</h3>
      <p>{content?.description}</p>
    </div>
  );
};

export default Container2;
