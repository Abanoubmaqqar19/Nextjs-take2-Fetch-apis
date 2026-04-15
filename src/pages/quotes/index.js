import React from "react";

const QuotesPage = ({ quotes }) => {
  return (
    <section className="recipes-page quotes-page">
      <div className="recipes-header">
        <div>
          <p className="section-label">Daily quotes</p>
          <h1>Inspiring quotes from real people</h1>
          <p className="section-description">
            Browse meaningful quotes with author details. Every saying is
            displayed in a clean, modern card layout.
          </p>
        </div>
      </div>

      <div className="quote-grid">
        {quotes?.map((quote) => (
          <article key={quote.id} className="quote-card">
            <p className="quote-text">“{quote.quote}”</p>
            <div className="quote-meta">
              <span>{quote.author}</span>
              <span className="quote-tag">
                {quote.tags?.[0] ?? "Motivation"}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default QuotesPage;
export async function getServerSideProps() {
  const res = await fetch("https://dummyjson.com/quotes");
  const data = await res.json();
  return {
    props: {
      quotes: data.quotes || [],
    },
  };
}
