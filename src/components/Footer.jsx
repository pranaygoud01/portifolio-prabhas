import React from 'react';

const Footer = ({ items }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between  items-center h-auto sm:h-[60px] border-t border-stone-300 text-stone-600 px-4 sm:px-8 py-4 sm:py-0 gap-4 sm:gap-0">
      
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
        {items.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;

