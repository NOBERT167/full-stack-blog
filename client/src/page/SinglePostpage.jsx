import React from "react";
import Image from "../components/common/Image";
import { Link } from "react-router-dom";
import PostMenuActions from "../components/PostMenuActions";
import Search from "../components/Search";
import Comments from "../components/Comments";

const SinglePostpage = () => {
  return (
    <div className="flex flex-col gap-8">
      {/* details */}
      <div className="flex gap-8">
        <div className="lg:w-3/5 flex flex-col gap-8">
          <h1 className="text-xl md:text-3xl xl:text-4xl 2xl:text-5xl font-semibold">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia,
            impedit.
          </h1>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Written by</span>
            <Link className="text-blue-800">John Doe</Link>
            <span>on</span>
            <Link className="text-blue-800">Web Design</Link>
            <span>2 days ago</span>
          </div>
          <p className="text-gray-500 font-medium">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum
            veniam excepturi nobis ad iste eveniet consequatur soluta
            accusantium ipsa nisi.
          </p>
        </div>
        <div className="hidden lg:block w-2/5">
          <Image src="postImg.jpeg" w="600" className="rounded-2xl" />
        </div>
      </div>

      {/* content */}
      <div className="flex flex-col md:flex-row gap-12">
        {/* text */}
        <div className="lg:text-lg flex flex-col gap-6 text-justify">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure,
            fugit magnam. Impedit neque repudiandae quisquam ullam laudantium
            accusantium quas, nesciunt atque reprehenderit! Eveniet minus earum
            beatae eum quam ipsam natus recusandae incidunt vel et aperiam eos
            exercitationem animi at perspiciatis blanditiis tempora, harum eaque
            distinctio rem dolorem hic molestias! Officia eligendi perferendis
            commodi ratione, nostrum omnis non aperiam optio labore officiis
            dolor pariatur voluptates illo voluptatum unde. Vel quo officiis
            tempora quisquam, alias illum, soluta maiores provident dignissimos
            minus nihil. Labore porro maxime nobis dolores inventore soluta
            praesentium? Deleniti doloribus dignissimos, ea nesciunt maiores eos
            illum odit, exercitationem delectus autem repellat dolorum saepe
            amet molestias architecto ipsum quibusdam iure nam. Reiciendis optio
            itaque enim, asperiores in et officia sed accusamus facere, minima
            maiores expedita ducimus quidem nesciunt aut exercitationem? Nihil
            doloremque voluptatem, quae libero itaque aut ab! Dolorem quas
            dolore nulla in aspernatur! Deserunt labore vitae expedita aperiam
            perspiciatis rem id eaque eum nulla sint quibusdam voluptas quam
            assumenda sit neque maxime illum sapiente molestiae quo,
            reprehenderit similique iure facere. Sed corrupti vitae voluptates,
            nulla cumque id dolore tempora velit autem tenetur voluptas ducimus
            voluptatibus vero magni, mollitia architecto non, porro ex
            doloremque veritatis incidunt quam! Aliquid non ut asperiores!
          </p>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure,
            fugit magnam. Impedit neque repudiandae quisquam ullam laudantium
            accusantium quas, nesciunt atque reprehenderit! Eveniet minus earum
            beatae eum quam ipsam natus recusandae incidunt vel et aperiam eos
            exercitationem animi at perspiciatis blanditiis tempora, harum eaque
            distinctio rem dolorem hic molestias! Officia eligendi perferendis
            commodi ratione, nostrum omnis non aperiam optio labore officiis
            dolor pariatur voluptates illo voluptatum unde. Vel quo officiis
            tempora quisquam, alias illum, soluta maiores provident dignissimos
            minus nihil. Labore porro maxime nobis dolores inventore soluta
            praesentium? Deleniti doloribus dignissimos, ea nesciunt maiores eos
            illum odit, exercitationem delectus autem repellat dolorum saepe
            amet molestias architecto ipsum quibusdam iure nam. Reiciendis optio
            itaque enim, asperiores in et officia sed accusamus facere, minima
            maiores expedita ducimus quidem nesciunt aut exercitationem? Nihil
            doloremque voluptatem, quae libero itaque aut ab! Dolorem quas
            dolore nulla in aspernatur! Deserunt labore vitae expedita aperiam
            perspiciatis rem id eaque eum nulla sint quibusdam voluptas quam
            assumenda sit neque maxime illum sapiente molestiae quo,
            reprehenderit similique iure facere. Sed corrupti vitae voluptates,
            nulla cumque id dolore tempora velit autem tenetur voluptas ducimus
            voluptatibus vero magni, mollitia architecto non, porro ex
            doloremque veritatis incidunt quam! Aliquid non ut asperiores!
          </p>
        </div>
        {/* menu */}
        <div className="px-4 h-max sticky top-8">
          <h1 className="mb-4 text-sm font-medium">Author</h1>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-8">
              <Image
                src="userImg.jpeg"
                w="48"
                h="48"
                className="w-12 h-12 rounded-full obcject-cover"
              />
              <Link className="text-blue-800">John Doe</Link>
            </div>
            <p className="text-sm text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quae.
            </p>
            <div className="flex gap-2">
              <Link>
                <Image src="facebook.svg" />
              </Link>
              <Link>
                <Image src="instagram.svg" />
              </Link>
            </div>
          </div>
          <PostMenuActions />
          <h1 className="mt-8 mb-4 text-sm font-medium">Categories</h1>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="underline">
              All
            </Link>
            <Link to="/" className="underline">
              Web Design
            </Link>
            <Link to="/" className="underline">
              Development
            </Link>
            <Link to="/" className="underline">
              Databases
            </Link>
            <Link to="/" className="underline">
              Search Engines
            </Link>
            <Link to="/" className="underline">
              Marketing
            </Link>
          </div>
          <h1 className="mt-8 mb-4 text-sm font-medium">Search</h1>
          <Search />
        </div>
      </div>
      <Comments />
    </div>
  );
};

export default SinglePostpage;
