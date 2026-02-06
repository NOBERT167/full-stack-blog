import { useUser } from "@clerk/clerk-react";
import React from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const Write = () => {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) return <div>Loading...</div>;

  if (isLoaded && !isSignedIn) return <div>Sign in to create a post</div>;
  return (
    <div className="h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] flex gap-6">
      <h1 className="text-xl font-light">Create a New Post</h1>
      <form action="flex flex-col gap-6 flex-1 mb-6">
        <button className="bg-white p-2 shadow-md rounded-xl text-sm text-gray-50 w-max">
          add a cover image
        </button>
        <input
          type="text"
          className="text-4xl font-semibold bg-transparent outline-none"
          placeholder="My Awesome Story"
        />
        <div className="flex items-center gap-4">
          <label htmlFor="category" className="text-sm">
            Choose a Category
          </label>
          <select
            name="category"
            id="category"
            className="p-2 rounded-xl bg-white shadow-md"
          >
            <option value="general">General</option>
            <option value="web-design">Web Design</option>
            <option value="development">Development</option>
            <option value="databases">Databases</option>
            <option value="search-engines">Search Engines</option>
            <option value="marketting">Marketting</option>
            <option value="other">Other</option>
          </select>
        </div>
        <textarea
          name="desc"
          placeholder="A Short Description"
          className="p-4 rounded-xl bg-white shadow-md"
        />
        <ReactQuill
          className="flex-1 rounded-xl bg-white shadow-md"
          theme="snow"
        />
        <button
          type="submit"
          className="bg-blue-800 text-white font-medium rounded-xl p-2 mt-4 w-36"
        >
          Publish
        </button>
      </form>
    </div>
  );
};

export default Write;
