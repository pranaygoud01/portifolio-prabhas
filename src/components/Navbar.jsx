import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { Link } from '@tanstack/react-router';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
 let Navtag=[{
 
   item:"Home",
   path:"/home",
 },
 {
  item:"Projects",
  path:"/projects",
 },
 {
 
   item:"Blogs",
   path:"/blogs",
 },
 {
  item:"Certificates",
  path:"/certificates",
 },
 {
 
   item:"Contact Us",
   path:"/contact",
 },
]

  return (
    <div className="fixed z-50 w-full">
      <div className="flex justify-between items-center px-4 w-full h-[50px] bg-white border-b border-stone-300">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="./p-logo.png" className="h-8 w-8 rounded-2xl" alt="logo" />
          <p className="text-stone-900 font-semibold text-lg">Prabhas's Portfolio</p>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center">
          <ul className="flex gap-10 mr-7">
            {Navtag.map((tag) => (
              <Link 
                key={tag}
                to={tag.path}
                className="cursor-pointer text-stone-800 font-semibold hover:text-gray-600 text-sm"
              >
                {tag.item}
              </Link>
            ))}
          </ul>
          <div className="ml-4 text-sm h-8 w-8 rounded-full text-stone-900 bg-stone-300 flex justify-center items-center cursor-pointer">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <FontAwesomeIcon
            icon={menuOpen ? faTimes : faBars}
            size="lg"
            className="cursor-pointer text-stone-900"
            onClick={() => setMenuOpen(!menuOpen)}
          />
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white w-full border-t border-stone-300">
          <ul className="flex flex-col items-center py-4 gap-4">
            {Navtag.map((tag) => (
              <li
                key={tag}
                className="cursor-pointer text-stone-900 font-semibold hover:text-gray-600"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
