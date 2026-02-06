import React, { useState } from "react";
import PostListItem from "../components/PostListItem";
import SideMenu from "../components/SideMenu";

const PostListpage = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center flex-col gap-12 mb-8">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="md:hidden bg-blue-800 text-sm text-white rounded-2xl px-4 py-2 mb-4"
      >
        {open ? "Close" : "Filter or Search"}
      </button>
      <h1 className="mb-8 text-2xl">Development Blog</h1>
      <div className="fle flex-col-reverse md:flex-row gap-8">
        <PostListItem />
      </div>
      <div className={`${open ? "block" : "hidden"} md:block `}>
        <SideMenu />
      </div>
    </div>
  );
};

export default PostListpage;
