import React from "react";
import { Link } from "react-router-dom";
import MainCategories from "../components/MainCategories";
import FeaturedPosts from "../components/FeaturedPosts";
import PostListpage from "./PostListpage";

const Homepage = () => {
  return (
    <div className="mt-4 flex flex-col gap-4">
      {/* Breadcrumbs */}
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <span>.</span>
        <span className="text-blue-800">Blog and Articles</span>
      </div>
      {/* Introduction */}
      <div className="flex items-center justify-between">
        {/* titles */}
        <div className="">
          <h1 className="text-gray-800 text-2xl md:text-5xl lg:text-6xl font-bold">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          </h1>
          <p className="mt-8 text-md md:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        {/* animated button */}
        <Link to="/write" className="hidden md:block">
          <text>
            <textPath href="#text">Write your story</textPath>
            <textPath href="#text">Share your idea</textPath>
          </text>
        </Link>
      </div>
      {/* Categories */}
      <MainCategories />
      {/* Featured post */}
      <FeaturedPosts />
      {/* post list */}
      <div className="">
        <h1 className="my-8 text-2xl text-gray-600 ">Recent Posts</h1>
        <PostListpage />
      </div>
    </div>
  );
};

export default Homepage;
