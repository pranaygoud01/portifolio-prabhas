import React from 'react';

const Body = () => {
  return (
    <div className="flex justify-center px-5 py-6 lg:px-40 lg:py-10">
      <div
        className="
          w-full max-w-[1500px] 
          h-[480px] sm:h-[420px] md:h-[380px] lg:h-[480px] 
          mt-[90px] border-stone-400 border rounded-2xl 
          bg-[url('bg2.webp')] bg-cover bg-center 
          flex flex-col justify-end p-6 relative overflow-hidden
        "
      >
        {/* Overlay to improve text readability */}
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>

        {/* Details section */}
        <div className="relative z-10">
          <h2 className="text-stone-50 text-3xl font-bold">Palle Prabhas</h2>
          <h4 className="text-stone-200 ml-1 mt-1">Full-Stack Developer</h4>
          <button className="mt-4 bg-stone-600 cursor-pointer text-white px-4 py-2 rounded-lg hover:bg-stone-500 transition">
            Download CV
          </button>
        </div>
      </div>
    </div>
  );
};

export default Body;
