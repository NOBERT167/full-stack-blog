import React from "react";
import { Search } from "lucide";

const Search = () => {
  return (
    <div className="bg-gray-100 p-2 rounded-full flex items-center gap-2">
      <input type="text" placeholder="Search" className="" />
      <search />
      <input
        type="text"
        placeholder="Search a post....."
        className="bg-transparent"
      />
    </div>
  );
};

export default Search;
