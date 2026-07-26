import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

const tabsList = [
  { genre: "All", id: 10 },
  { genre: "Action", id: 1 },
  { genre: "Drama", id: 2 },

  { genre: "Comedy", id: 3 },

  { genre: "Thriller", id: 4 },

  { genre: "Sci-Fi", id: 5 },

  { genre: "Romance", id: 6 },

  { genre: "Horror", id: 7 },

  { genre: "Fantasy", id: 8 },
];

export default function Homepage() {
  const [movies, setMovies] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filerMovies, setFilterMovies] = useState(movies);
  const navigate = useNavigate();
  useEffect(() => {
    const token = Cookies.get("jwt_token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    const fetchMoviesData = async () => {
      try {
        const res = await axios.get(
          "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/30b12fdc-6241-4f6c-a871-21a21aff6216_Movie_data.json",
        );

        console.log(res.data);
        setMovies(res.data);
      } catch (e) {
        console.log(e.message);
      }
    };

    fetchMoviesData();
  }, []);

  const onClickLogoutBtn = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  const handleMovieClick = (id) => {
    console.log(id);
  };

  let filteredData = [];

  if (selectedCategory === "All") {
    filteredData = movies;
  } else {
    filteredData = movies.filter((item) => item.genre === selectedCategory);
  }

  return (
    <div>
      <div className="homepage-container">
        <div>
          <header className="navbar">
            <div className="logo">NETFLIX</div>
            <nav className="nav-links">
              <Link to="/" className="nav-items active">
                Home
              </Link>
              <Link to="/watch-later" className="nav-items">
                Watch Later
              </Link>
              <button className="logout-btn" onClick={onClickLogoutBtn}>
                Logout
              </button>
            </nav>
          </header>
        </div>
      </div>

      <div className="background-image-container">
        <div className="content-box">
          <h1 className="hero-title">
            Discover your next <br /> favourite
          </h1>
          <p className="hero-description">
            Browse 50+ titles across every genre. Add to Watch Later and pick up
            anytime.
          </p>
        </div>
      </div>

      {/* Trending Movies Section */}
      <div className="trending-section">
        <h2 className="heading">Trending Now</h2>
        <div className="movies-container">
          <div className="movie-list">
            {[...movies, ...movies].map((item, index) => (
              <Link to={`/movies/${item.id}`}>
                <div
                  key={`${item.id}-${index}`}
                  className="card"
                  onClick={() => handleMovieClick(item.id)}
                >
                  <img
                    src={item.backdrop}
                    alt={item.title}
                    className="poster-img"
                  />
                  <div className="overlay">
                    <span className="rating">★ {item.rating}</span>
                    <div className="details">
                      <h4 className="title">{item.title}</h4>
                      <p className="genre">{item.genre}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="trending-section">
        <h2 className="heading">Fresh Releases</h2>
        <div className="movies-container">
          <div className="movie-list">
            {[...movies, ...movies].map((item, index) => (
              <Link to={`/movies/${item.id}`}>
                <div
                  key={`${item.id}-${index}`}
                  className="card"
                  onClick={() => handleMovieClick(item.id)}
                >
                  <img
                    src={item.backdrop}
                    alt={item.title}
                    className="poster-img"
                  />
                  <div className="overlay">
                    <span className="rating">★ {item.rating}</span>
                    <div className="details">
                      <h4 className="title">{item.title}</h4>
                      <p className="genre">{item.genre}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter and Movie Grid Section */}
      <div className="grid-section">
        {/* Category Tabs */}
        <div className="tabs-list">
          {tabsList.map((item) => (
            <button
              key={item.id}
              className={
                selectedCategory === item ? "tab-btn active" : "tab-btn"
              }
              onClick={() => setSelectedCategory(item.genre)}
            >
              {item.genre}
            </button>
          ))}
        </div>

        {/* Movies Grid */}
        <div className="grid-container">
          {filteredData.map((movie) => (
            <Link to={`/movies/${movie.id}`}>
              <div
                key={movie.id}
                className="grid-card"
                onClick={() => console.log(movie.id)}
              >
                <img
                  src={movie.backdrop}
                  alt={movie.title}
                  className="grid-poster"
                />

                {/* Rating badge on top right */}
                <div className="grid-rating">★ {movie.rating}</div>

                {/* Movie Info Overlay */}
                <div className="grid-overlay">
                  <h4 className="grid-title">{movie.title}</h4>
                  <p className="grid-info">
                    {movie.genre} · {movie.year || "2023"} ·{" "}
                    {movie.duration || "90 min"}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
