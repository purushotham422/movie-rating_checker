import React, { useState } from "react";
import "./index.css";

function App() {
  const [movieName, setMovieName] = useState(""); // Stores what you type
  const [movieData, setMovieData] = useState(null); // Stores the API result
  // The function to get data
  async function searchMovie() {
    const response = await fetch(
      `https://www.omdbapi.com/?i=tt3896198&apikey=111a693&t=${movieName}`,
    );
    const data = await response.json();
    setMovieData(data); // Put the result into our state
  }

  return (
    <div className="div">
      <div style={{ padding: "20px" }}>
        <h1 className="header">Movie Search</h1>
        <input
          type="text"
          placeholder="Type movie title..."
          onChange={(e) => setMovieName(e.target.value)}
          className="text"
        />
        <span style={{ padding: "10px" }}> </span>
        <button onClick={searchMovie} className="click">
          Search
        </button>
        {movieData && (
          <div>
            <h2
              style={{
                fontWeight: "bolder",
                color: "#103455",
                paddingLeft: "270px",
              }}
            >
              {movieData.Title}
            </h2>
            <img
              src={movieData.Poster}
              alt="poster"
              width="200"
              class="image"
            />
            <p>
              <span class="story">StoryLine:</span>
              {movieData.Plot}
            </p>
            <p>
              <span class="year">Year:</span> {movieData.Year}
            </p>
            <p>
              <span class="genre">Genre:</span> {movieData.Genre}
            </p>
            <p>
              <span class="rating">Rating:</span> {movieData.imdbRating}/10
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
export default App;
