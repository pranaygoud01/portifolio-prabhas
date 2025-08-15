import React from 'react';

const Experiencebar = () => {
  return (
    <div className="px-4 sm:px-6 md:px-12 lg:px-40">
      {/* Title */}
      <div className="font-semibold text-[28px] text-stone-800 mb-6 text-left">
        Experience
      </div>
      <br/>
      {/* Experience 1 */}
      <div className="border-l border-stone-300 pl-6 pb-8">
        <p className="font-semibold text-[21px] max-lg:text-[18px] text-stone-800 mb-1">
          Web Developer
        </p>
        <h2 className="mb-1 text-stone-500">2023-2024</h2>
        <p className="text-stone-700 max-lg:text-[15px] max-w-[700px]">
          Developed websites and landing pages for clients using HTML, CSS, and JavaScript, ensuring cross-browser compatibility and performance optimization.
        </p>
      </div>

      {/* Experience 2 */}
      <div className="border-l border-stone-300 pl-6 pb-8">
        <p className="font-semibold text-[21px] max-lg:text-[18px] text-stone-800 mb-1">
          Frontend Developer at NITK
        </p>
        <h2 className="mb-1 text-stone-500">Feb 2025 - April 2025</h2>
        <p className="text-stone-700 max-lg:text-[15px] max-w-[700px]">
          Built internal dashboards and enhanced accessibility features for their academic portal using React and Tailwind CSS.
        </p>
      </div>
    </div>
  );
};

export default Experiencebar;
