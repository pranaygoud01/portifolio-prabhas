import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLink } from '@fortawesome/free-solid-svg-icons';

const Projects = () => {
  return (
    <div>
      {/* Section Title */}
      <div>
        <p className="ml-[150px] mt-20 max-md:ml-5 max-md:mt-10 font-semibold text-[28px] text-stone-800">
          Projects
        </p>
      </div>

      {/* Project Cards Container */}
      <div className="flex flex-wrap gap-6 justify-center ml-20 max-md:flex-col items-center mt-8">
        
        {/* Project 1 */}
        <div className="h-[303px] w-[399px] rounded-2xl pl-1.5 pt-1 hover:shadow-xl hover:shadow-gray-950/30">
          <div className="relative group rounded-2xl h-[220px] w-full overflow-hidden">
            <img
              src="p1.png"
              className="h-full w-full object-cover rounded-xl"
              alt="Project"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="bg-white text-black px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </button>
              <button className="bg-stone-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faLink} /> Link
              </button>
            </div>
          </div>
          <h1 className="font-semibold text-[17px] ml-3 text-stone-800">
            SmartStocks
          </h1>
          <p className="text-stone-600 font-light text-[13px] ml-3">
            SmartStocks is a full-stack MERN application integrated with Machine Learning to provide real-time stock insights, trend..
          </p>
        </div>

        {/* Project 2 */}
        <div className="h-[303px] w-[399px] rounded-2xl pl-1.5 pt-1 hover:shadow-xl hover:shadow-gray-950/30">
          <div className="relative group rounded-2xl h-[220px] w-full overflow-hidden">
            <img
              src="p1.png"
              className="h-full w-full object-cover rounded-xl"
              alt="Project"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="bg-white text-black px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </button>
              <button className="bg-stone-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faLink} /> Link
              </button>
            </div>
          </div>
          <h1 className="font-semibold text-[17px] ml-3 text-stone-800">
            SmartStocks
          </h1>
          <p className="text-stone-600 font-light text-[13px] ml-3">
            SmartStocks is a full-stack MERN application integrated with Machine Learning to provide real-time stock insights, trend..
          </p>
        </div>

        {/* Project 3 */}
        <div className="h-[303px] w-[399px] rounded-2xl pl-1.5 pt-1 hover:shadow-xl hover:shadow-gray-950/30">
          <div className="relative group rounded-2xl h-[220px] w-full overflow-hidden">
            <img
              src="p1.png"
              className="h-full w-full object-cover rounded-xl"
              alt="Project"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="bg-white text-black px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </button>
              <button className="bg-stone-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                <FontAwesomeIcon icon={faLink} /> Link
              </button>
            </div>
          </div>
          <h1 className="font-semibold text-[17px] ml-3 text-stone-800">
            SmartStocks
          </h1>
          <p className="text-stone-600 font-light text-[13px] ml-3">
            SmartStocks is a full-stack MERN application integrated with Machine Learning to provide real-time stock insights, trend..
          </p>
        </div>

      </div>
    </div>
  );
};

export default Projects;
