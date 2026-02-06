import React from "react";
import { Link } from "react-router-dom";
import Image from "./common/Image";

const PostListItem = () => {
  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* image */}
      <div className="md:hidden xl:block xl:w-1/3">
        <Image
          src="postImg.jpeg"
          className="rounded-2xl object-cover"
          w="735"
        />
      </div>

      {/* details */}
      <div className="flex flex-col gap-4 xl:w-2/3">
        <Link to="/test" className="text-4xl font-semibold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates,
          optio.
        </Link>
        <div className="flex gap-2 text-gray-400 text-sm">
          <span>Written by</span>
          <Link to="/test" className="text-blue-800">
            John Doe
          </Link>
          <span>on</span>
          <Link to="/test" className="text-blue-800">
            Web Design
          </Link>
          <span>2 days ago</span>
        </div>

        {/* content */}
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates,
          optio.
        </p>
        <Link to="/test" className="underline text-blue-800">
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default PostListItem;
