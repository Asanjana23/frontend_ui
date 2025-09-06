import React, { useState, useEffect } from 'react';

const Container6 = ({ content }) => {
  const reviews = content?.reviews || [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div className="container-box" id="reviews">
      <h3>{content?.title}</h3>
      {reviews.length > 0 && (
        <p className="text-center">“{reviews[index]}”</p>
      )}
    </div>
  );
};

export default Container6;
