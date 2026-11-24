import React from "react";

export default function App() {
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "93652e0971msh3b01c85cb7a7f39p16785ajsn231625015e14",
      "x-rapidapi-host": "imdb236.p.rapidapi.com",
    },
  };

  // Example usage:
  fetch("https://imdb236.p.rapidapi.com/api/imdb/most-popular-movies", options)
    .then((response) => response.json())
    .then((response) => console.log(response))
    .catch((err) => console.error(err));
  return <div></div>;
}
