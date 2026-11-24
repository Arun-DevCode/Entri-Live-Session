import React, { useState, memo } from "react";

function SearchBar() {
  const [keyword, setKeyword] = useState("");
  console.log("Search Bar Rendered!");
  return (
    <div>
      <input
        type="text"
        placeholder="Search For ebooks"
        onChange={(e) => setKeyword(e.target.value)}
      />
    </div>
  );
}

export default memo(SearchBar);
