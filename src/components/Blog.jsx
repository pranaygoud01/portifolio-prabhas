import React from 'react';

const Blog = () => {
  return (
    <div className="px-5 lg:px-38 py-10">
      {/* Section Title */}
      <h1 className="text-center lg:text-left font-semibold text-[28px] text-stone-800">
        Blogs
      </h1>

      {/* Blog Post 1 */}
      <div className="flex flex-col lg:flex-row gap-6 mt-8 ml-10 items-center lg:items-start">
        <div className="flex-1">
          <p className="text-[21px] font-semibold cursor-pointer">
            🎓 Grab a FREE Domain with GitHub Education Pack – A Complete Guide for Students 🚀
          </p>
          <p className="mt-4 text-blue-600 text-[14px] leading-relaxed">
            Are you a student looking to kickstart your portfolio, project, or startup idea online—but don’t want to pay for a domain yet? 💸 Good news: GitHub Ed...
          </p>
          <button className="mt-5 bg-stone-200 text-[12px] font-semibold px-4 py-2 rounded-3xl hover:bg-stone-300 cursor-pointer">
            Read More..
          </button>
        </div>
        <div className="flex-shrink-0  ">
          <img
            src="./gitb.png"
            alt="gitpost"
            className="w-full lg:w-[500px] h-auto max-h-[250px] rounded-2xl object-cover cursor-pointer"
          />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 mt-12 ml-10 items-center lg:items-start">
        <div className="flex-1">
          <p className="text-[21px] font-semibold cursor-pointer">
            How to write highly readable React code — 10 coding style tips
          </p>
          <p className="mt-4 text-blue-600 text-[14px] leading-relaxed">
            When doing code reviews, developers rarely get enough time to truly understand each line of code we’re reviewing. Instead, we have to quickly ponder t...
          </p>
          <button className="mt-5 bg-stone-200 text-[12px] font-semibold px-4 py-2 rounded-3xl hover:bg-stone-300 cursor-pointer">
            Read More..
          </button>
        </div>
        <div className="flex-shrink-0">
          <img
            src="./react.jpg"
            alt="reactpost"
            className="w-full lg:w-[500px] h-auto max-h-[250px] rounded-2xl object-cover cursor-pointer"
          />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 mt-12 ml-10 items-center lg:items-start">
        <div className="flex-1">
          <p className="text-[21px] font-semibold cursor-pointer">
            The Power of Technology: Shaping the Future of Our World

          </p>
          <p className="mt-4 text-blue-600 text-[14px] leading-relaxed">
            Technology has become an inseparable part of our daily lives. From the smartphones in our hands to artificial intelligence revolutionizing industries,...
          </p>
          <button className="mt-5 bg-stone-200 text-[12px] font-semibold px-4 py-2 rounded-3xl hover:bg-stone-300 cursor-pointer">
            Read More..
          </button>
        </div>
        <div className="flex-shrink-0">
          <img
            src="./tec.png"
            alt="reactpost"
            className="w-full lg:w-[500px] h-auto max-h-[250px] rounded-2xl object-cover cursor-pointer"
          />
        </div>
        </div>
    </div>
  );
};

export default Blog;
