import React, { useEffect, useState } from "react";
import "./index.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Cookie from "js-cookie";

export default function MovieDetails() {
  const [displayedMovie, setDisplayedMovie] = useState(null);
  const [isAdded, setIsAdded] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const res = await axios.get(
          "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/30b12fdc-6241-4f6c-a871-21a21aff6216_Movie_data.json",
        );

        const movies = res.data;

        // 1. Find the selected movie
        const selectedMovie = movies.find(
          (item) => String(item.id) === String(id),
        );

        setDisplayedMovie(selectedMovie);

        // 2. CHECK LOCALSTORAGE: Sync button state on initial page load
        const savedList = JSON.parse(
          localStorage.getItem("nxtflix_watch_later") || "[]",
        );
        const existsInWatchLater = savedList.some(
          (item) => String(item.id) === String(id),
        );

        setIsAdded(existsInWatchLater);
      } catch (e) {
        console.log(e.message);
      }
    };

    fetchMovieData();
  }, [id]);

  // Loading state while data is fetching
  if (!displayedMovie) {
    return <div style={{ color: "#fff", padding: "20px" }}>Loading...</div>;
  }

  const onClickWatchLater = () => {
    const savedList = JSON.parse(
      localStorage.getItem("nxtflix_watch_later") || "[]",
    );

    const isAlreadyAdded = savedList.some(
      (item) => String(item.id) === String(displayedMovie.id),
    );

    let updatedList = [];

    if (isAlreadyAdded) {
      // Remove from array
      updatedList = savedList.filter(
        (item) => String(item.id) !== String(displayedMovie.id),
      );
      setIsAdded(false);
    } else {
      // Add to array
      updatedList = [...savedList, displayedMovie];
      setIsAdded(true);
    }

    // Save updated list back to localStorage
    localStorage.setItem("nxtflix_watch_later", JSON.stringify(updatedList));
  };

  const onClickLogout = () => {
    Cookie.remove("jwt_token");
    navigate("/login");
  };

  return (
    <div className="movie-details-page">
      {/* Top Navbar */}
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
          <span className="nav-item" onClick={() => navigate("/watch-later")}>
            Watch Later
          </span>
          <button className="logout-btn" onClick={onClickLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <div className="details-container">
        <div
          className="backdrop-bg"
          style={{ backgroundImage: `url(${displayedMovie.backdrop})` }}
        ></div>

        <div className="movie-content">
          <img
            src={displayedMovie.poster}
            alt={displayedMovie.title}
            className="poster-card"
          />

          <div className="info-section">
            <h2 className="movie-title">{displayedMovie.title}</h2>

            <div className="meta-info">
              <span className="genre-badge">{displayedMovie.genre}</span>
              <span className="meta-item">{displayedMovie.year}</span>
              <span className="meta-item">{displayedMovie.duration}</span>
              <span className="rating-item">★ {displayedMovie.rating}</span>
            </div>

            <p className="description">{displayedMovie.overview}</p>

            <div className="button-group">
              <button
                className={`watch-later-btn ${isAdded ? "added" : ""}`}
                onClick={onClickWatchLater}
              >
                {isAdded ? "✓ In Watch Later" : "+ Watch Later"}
              </button>
              <button className="back-btn" onClick={() => navigate("/")}>
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
