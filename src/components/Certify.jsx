import React from 'react'
import {faJava} from '@fortawesome/free-brands-svg-icons'
import {faNode} from '@fortawesome/free-brands-svg-icons'
import { faCopyright } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
const Certify = () => {
  return (
    <div>
      <div className="px-4 sm:px-6 md:px-12 lg:px-35  ">
          
                {/* Certificate Cards */}
                <div className="flex flex-wrap gap-20 justify-center ml-20 lg:justify-start">
                  <a href='https://media.licdn.com/dms/document/media/v2/D561FAQH9mv7zP7teEg/feedshare-document-pdf-analyzed/B56ZPQHupcG8Ag-/0/1734363520404?e=1756339200&v=beta&t=l_vXSy5BRQvw-ymEGTvtMZrwbw7OU6NaZ4idmNGfWt0'>
                  <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[16px] px-4 py-4 w-full sm:w-[300px] md:w-[280px] ">
                    <FontAwesomeIcon icon={faJava} /> 
                    <span>Core Java Certificate</span>
                  </div></a>
          
                  <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[16px] px-4 py-4 w-full sm:w-[300px] md:w-[280px]">
                    <FontAwesomeIcon icon={faNode} /> 
                    <span>Node js</span>
                  </div>
          
                  <div className="flex items-center gap-2 cursor-pointer bg-stone-100 shadow-md hover:shadow-lg duration-300 rounded-2xl font-semibold text-[14px] px-4 py-4 w-full sm:w-[300px] md:w-[280px]">
                    <FontAwesomeIcon icon={faCopyright} />
                    <span>C language</span>
                  </div>
                </div>
              </div>
    </div>
  )
}

export default Certify

