import React from 'react';

const Container3 = ({ content }) => {
  console.log("📚 Container3:", content);

  return (
    <section id="c3" className="container-box">
      <h2>{content?.title}</h2>
      <div className="book-grid">
        {content?.books?.map((book, i) => {
          console.log("👉 Rendering book cover:", book.cover);
          return (
            <div key={i} className="book-card">
              <img 
                src={process.env.PUBLIC_URL + book.cover} 
                alt={book.title} 
                className="book-cover"
                onError={(e) => e.target.src = "https://via.placeholder.com/120x180?text=No+Image"} 
              />
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Container3;
