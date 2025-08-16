import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faDesktop } from '@fortawesome/free-solid-svg-icons';

const Certificates = () => {
  return (
    <div className="px-4 sm:px-6 md:px-12 lg:px-35">
      {/* Title */}
      <div className="font-semibold text-[28px] text-stone-800 mb-6">
        Certificates
      </div>

      {/* Certificate Cards */}
      <div className="flex flex-wrap gap-20 justify-center ml-20 lg:justify-start">
      
        <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[16px] px-4 py-4 w-full sm:w-[300px] md:w-[280px]">
          <FontAwesomeIcon icon={faReact} /> 
          <span>React Certificate</span>
        </div>
  
        <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[16px] px-4 py-4 w-full sm:w-[300px] md:w-[280px]">
          <FontAwesomeIcon icon={faDatabase} /> 
          <span>Master Class in MySQL</span>
        </div>
        <a href='https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Skyscanner/km4rw7dihDr3etqom_Skyscanner_tdgqytD6fpy7wZcRr_1724516956133_completion_certificate.pdf'>
        <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[14px] px-4 py-4 w-full sm:w-[300px] md:w-[280px]">
          <FontAwesomeIcon icon={faDesktop} /> 
          <span>Front-End Software Engineering Job Simulation</span>
        </div></a>
      </div>
    </div>
  );
};

export default Certificates;
