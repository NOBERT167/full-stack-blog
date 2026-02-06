import React from "react";
import Comment from "./Comment";

const Comments = () => {
  return (
    <div className="flex flex-col gap-8 lg:3/5">
      <h1 className="text-xl text-gray-500 underline">Comments</h1>
      <div className="flex items-center justify-between gap-8 w-full">
        <textarea
          className="w-full p-4 rounded-xl"
          placeholder="Write your comment..."
        />
        <button className="bg-blue-800 py-3 px-4 rounded-xl text-white font-medium">
          Send
        </button>
      </div>
      <Comment />
    </div>
  );
};

export default Comments;
