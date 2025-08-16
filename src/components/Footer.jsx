import React from 'react';

const Footer = () => {
  let footer=[{
    item:".Linked in",
    path:"https://www.linkedin.com/in/prabhas-goud/"
  },
  {
    item:".Git Hub",
    path:"https://github.com/prabhasgoud01",
  },
  {
    item:".Blogs",
    path:"/blogs",
  },
  {
    item:".Contact Us",
    path:"/contact",
  },
];
  return (
    <div className="flex flex-col sm:flex-row justify-between  items-center h-auto sm:h-[60px] border-t border-stone-300 text-stone-600 px-4 sm:px-8 py-4 sm:py-0 gap-4 sm:gap-0 border-b-1">
      
      {/* Left text */}
      <div className="text-base text-center sm:text-left">
       Prabhas Portifolio 🎓
      </div>

      {/* Middle text */}
      <div className="text-stone-800 text-center ">
        © 2025 Prabhas Palle. All rights reserved.
      </div>

      {/* Links */}
      <ul className="flex gap-6 text-base cursor-pointer justify-center flex-wrap">
        {footer.map((tag) => (
          <a href={tag.path} key={tag}>{tag.item}</a>
        ))}
      </ul>
    </div>
  );
};

export default Footer;

