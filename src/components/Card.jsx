import { useState } from 'react';

export default function Card({ title, description, number, accent }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={`like-card ${accent}`}>
      <div className="card-topline">
        <span className="card-number">{number}</span>
        <span className={`heart-mark ${liked ? 'is-liked' : ''}`} aria-hidden="true">
          {liked ? '♥' : '♡'}
        </span>
      </div>

      <div className="card-copy">
        <p className="eyebrow">A LITTLE INSPIRATION</p>
        <h2>{title}</h2>
        <p className="card-description">{description}</p>
      </div>

      <div className="card-bottom">
        <span className={`status ${liked ? 'status-liked' : ''}`} aria-live="polite">
          <span className="status-dot" />
          {liked ? 'Liked' : 'Not liked'}
        </span>
        <button
          className={`like-button ${liked ? 'unlike-button' : ''}`}
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked(current => !current)}
        >
          {liked ? 'Unlike' : 'Like'} <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
        </button>
      </div>
    </article>
  );
}