import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookie from "js-cookie";
import "./index.css";

export default function WatchLater() {
  const [watchLaterMovies, setWatchLaterMovies] = useState([]);
  const navigate = useNavigate();

  // Load saved movies from localStorage when component mounts
  useEffect(() => {
    const savedMovies = localStorage.getItem("nxtflix_watch_later");
    if (savedMovies) {
      setWatchLaterMovies(JSON.parse(savedMovies));
    } else {
      setWatchLaterMovies([]);
    }
  }, []);

  const onClickBrowseMovies = () => {
    navigate("/");
  };

  const onClickLogout = () => {
    Cookie.remove("jwt_token");
    navigate("/login");
  };

  const onClickMovieCard = (id) => {
    navigate(`/movies/${id}`);
  };

  return (
    <div className="watch-later-page">
      <nav className="navbar">
        <h1
          className="logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          NXTFLIX
        </h1>
        <div className="nav-links">
          <span className="nav-item" onClick={() => navigate("/")}>
            Home
          </span>
          <div className="watch-later-nav">
            <span className="nav-item active">Watch Later</span>
            {watchLaterMovies.length > 0 && (
              <span className="count-badge">{watchLaterMovies.length}</span>
            )}
          </div>
          <button className="logout-btn" onClick={onClickLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="watch-later-container">
        <h2 className="page-heading">Watch Later</h2>

        {watchLaterMovies.length === 0 ? (
          <div className="empty-view">
            <p className="empty-text">Your Watch Later list is empty.</p>
            <button className="browse-btn" onClick={onClickBrowseMovies}>
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="watch-later-grid">
            {watchLaterMovies.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => onClickMovieCard(movie.id)}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="card-poster"
                />

                <span className="card-rating">★ {movie.rating}</span>

                <div className="card-overlay">
                  <h4 className="card-title">{movie.title}</h4>
                  <p className="card-meta">
                    {movie.genre} · {movie.year} · {movie.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
